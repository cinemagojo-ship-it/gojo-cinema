import nodemailer from "nodemailer";
import { buildBookingsWorkbookBuffer } from "./excel";
import { BookingEnquiry } from "./types";

const DEFAULT_BOOKING_EMAIL = "cinemagojo@gmail.com";

function escapeHtml(val: unknown): string {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEnquiryHtmlForm(enquiry: BookingEnquiry): string {
  const spaceName = enquiry.preferredSpace || "Any Available Space";
  const submittedAt = enquiry.createdAt
    ? enquiry.createdAt.replace("T", " ").slice(0, 19) + " UTC"
    : new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";
  const phoneDigits = enquiry.mobileNumber.replace(/[^\d]/g, "");
  const waHref = phoneDigits
    ? `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
        `Hi ${enquiry.fullName}, thank you for your booking enquiry (${enquiry.referenceCode}) at Gojo Cinema!`
      )}`
    : "";

  const fields: { label: string; value: string; highlight?: boolean }[] = [
    { label: "Reference Code", value: enquiry.referenceCode, highlight: true },
    { label: "Submitted At", value: submittedAt },
    { label: "Full Name", value: enquiry.fullName },
    { label: "Mobile Number", value: enquiry.mobileNumber },
    {
      label: "Customer Email",
      value: enquiry.emailAddress || "Not provided",
    },
    { label: "Theatre / Hall", value: spaceName, highlight: true },
    { label: "Experience / Occasion", value: enquiry.experience },
    { label: "Preferred Date", value: enquiry.preferredDate },
    { label: "Preferred Time", value: enquiry.preferredTime },
    { label: "Number of Guests", value: String(enquiry.numberOfGuests) },
  ];

  const rowsHtml = fields
    .map(
      (f) => `
      <tr>
        <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;background:#f8fafc;width:38%;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#475569;">
          ${escapeHtml(f.label)}
        </td>
        <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:${
          f.highlight ? "700" : "500"
        };color:${f.highlight ? "#be123c" : "#0f172a"};">
          ${escapeHtml(f.value)}
        </td>
      </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html>
<body style="margin:0;padding:24px;background:#fffdf9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;box-shadow:0 10px 25px rgba(15,23,42,0.08);">
    <div style="background:linear-gradient(135deg,#e11d48,#be123c);padding:22px 24px;color:#ffffff;">
      <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;opacity:0.9;">
        GOJO CINEMA · NEW WEBSITE INQUIRY FORM
      </p>
      <h1 style="margin:6px 0 0;font-size:22px;font-weight:700;">
        ${escapeHtml(spaceName)} — ${escapeHtml(enquiry.experience)}
      </h1>
    </div>

    <div style="padding:22px 24px;">
      <table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
        ${rowsHtml}
      </table>

      <div style="margin-top:16px;border:1px solid #e2e8f0;border-radius:10px;padding:14px;background:#fff1f4;">
        <p style="margin:0 0 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#be123c;">
          Special Requirements / Message
        </p>
        <p style="margin:0;font-size:14px;line-height:1.5;color:#0f172a;white-space:pre-wrap;">
          ${escapeHtml(enquiry.specialRequirements || "None specified")}
        </p>
      </div>

      <div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap;">
        ${
          phoneDigits
            ? `<a href="tel:${escapeHtml(
                enquiry.mobileNumber.replace(/[^\d+]/g, "")
              )}" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#e11d48;color:#ffffff;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">Call Guest</a>`
            : ""
        }
        ${
          waHref
            ? `<a href="${waHref}" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#059669;color:#ffffff;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-left:8px;">Reply on WhatsApp</a>`
            : ""
        }
      </div>

      <p style="margin:18px 0 0;font-size:12px;color:#64748b;">
        The updated Excel sheet (<strong>gojo-cinema-bookings.xlsx</strong>) is attached to this email.
      </p>
    </div>
  </div>
</body>
</html>`;
}

export async function sendEnquiryNotificationEmail(
  enquiry: BookingEnquiry,
  fallbackRecipient?: string,
  allEnquiries?: BookingEnquiry[]
): Promise<"sent" | "skipped_unconfigured" | "failed"> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const host =
    process.env.SMTP_HOST ||
    (user && user.toLowerCase().endsWith("@gmail.com") ? "smtp.gmail.com" : "");
  const port = Number(process.env.SMTP_PORT || "587");

  const toEmail =
    process.env.BUSINESS_NOTIFICATION_EMAIL ||
    (fallbackRecipient && !fallbackRecipient.includes("[ADD")
      ? fallbackRecipient
      : DEFAULT_BOOKING_EMAIL);

  if (!host || !user || !pass || !toEmail) {
    return "skipped_unconfigured";
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    const rowsForSheet =
      allEnquiries && allEnquiries.length > 0 ? allEnquiries : [enquiry];
    const workbookBuffer = buildBookingsWorkbookBuffer(rowsForSheet);
    const spaceName = enquiry.preferredSpace || "Any Available Space";

    await transporter.sendMail({
      from: `"Gojo Cinema Bookings" <${user}>`,
      to: toEmail,
      replyTo: enquiry.emailAddress || undefined,
      subject: `New Inquiry Form [${enquiry.referenceCode}] — ${spaceName} (${enquiry.experience})`,
      text: [
        `New Booking Enquiry Form Received for GOJO CINEMA`,
        `Reference: ${enquiry.referenceCode}`,
        `Full Name: ${enquiry.fullName}`,
        `Mobile: ${enquiry.mobileNumber}`,
        `Customer Email: ${enquiry.emailAddress || "Not provided"}`,
        `Theatre / Hall: ${spaceName}`,
        `Experience: ${enquiry.experience}`,
        `Preferred Date: ${enquiry.preferredDate}`,
        `Preferred Time: ${enquiry.preferredTime}`,
        `Guests: ${enquiry.numberOfGuests}`,
        `Special Requirements: ${enquiry.specialRequirements || "None"}`,
        ``,
        `Attached: gojo-cinema-bookings.xlsx (Excel spreadsheet with full booking details).`,
      ].join("\n"),
      html: buildEnquiryHtmlForm(enquiry),
      attachments: [
        {
          filename: "gojo-cinema-bookings.xlsx",
          content: workbookBuffer,
          contentType:
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      ],
    });

    return "sent";
  } catch (err) {
    console.error("[Enquiry Email Notification Error]", err);
    return "failed";
  }
}
