import { NextRequest, NextResponse } from "next/server";
import { createEnquiry, readDatabase, updateEnquiry } from "@/lib/db";
import { sendEnquiryNotificationEmail } from "@/lib/mailer";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body.fullName || "").trim();
    const mobileNumber = String(body.mobileNumber || "").trim();
    const emailAddress = String(body.emailAddress || "").trim();
    const experience = String(body.experience || "").trim();
    const preferredSpace =
      String(body.preferredSpace || "").trim() || "Any Available Space";
    const preferredDate = String(body.preferredDate || "").trim();
    const preferredTime = String(body.preferredTime || "").trim();
    const numberOfGuests = Number(body.numberOfGuests || 0);
    const specialRequirements = String(body.specialRequirements || "").trim();

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const phoneDigits = mobileNumber.replace(/[^\d]/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      return NextResponse.json(
        { error: "Please enter a valid mobile number (7–15 digits)." },
        { status: 400 }
      );
    }

    if (emailAddress && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
      return NextResponse.json(
        { error: "Please enter a valid email address or leave it blank." },
        { status: 400 }
      );
    }

    if (!experience) {
      return NextResponse.json(
        { error: "Please select an experience." },
        { status: 400 }
      );
    }

    if (!preferredDate) {
      return NextResponse.json(
        { error: "Please select your preferred date." },
        { status: 400 }
      );
    }

    if (!preferredTime) {
      return NextResponse.json(
        { error: "Please select your preferred time slot." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(numberOfGuests) || numberOfGuests < 1 || numberOfGuests > 200) {
      return NextResponse.json(
        { error: "Please enter a valid number of guests (1–200)." },
        { status: 400 }
      );
    }

    const db = await readDatabase();

    const enquiry = await createEnquiry({
      fullName,
      mobileNumber,
      emailAddress,
      experience,
      preferredSpace,
      preferredDate,
      preferredTime,
      numberOfGuests,
      specialRequirements,
      emailNotificationStatus: "skipped_unconfigured",
    });

    const latestDb = await readDatabase();
    const emailStatus = await sendEnquiryNotificationEmail(
      enquiry,
      latestDb.contact.email || "cinemagojo@gmail.com",
      latestDb.enquiries
    );
    if (emailStatus !== "skipped_unconfigured") {
      await updateEnquiry(enquiry.id, { emailNotificationStatus: emailStatus });
      enquiry.emailNotificationStatus = emailStatus;
    }

    const whatsappMessage = `Hi Gojo Cinema! I have submitted a booking enquiry (${enquiry.referenceCode}) for ${enquiry.preferredSpace || "Any Available Space"} — ${enquiry.experience} on ${enquiry.preferredDate} at ${enquiry.preferredTime} for ${enquiry.numberOfGuests} guest(s). Name: ${enquiry.fullName}.`;
    const whatsapp = buildWhatsAppUrl(db.contact.whatsappNumber, whatsappMessage);

    return NextResponse.json(
      {
        ok: true,
        enquiry: {
          id: enquiry.id,
          referenceCode: enquiry.referenceCode,
          experience: enquiry.experience,
          preferredSpace: enquiry.preferredSpace,
          preferredDate: enquiry.preferredDate,
          preferredTime: enquiry.preferredTime,
          numberOfGuests: enquiry.numberOfGuests,
          emailNotificationStatus: emailStatus,
        },
        whatsappUrl: whatsapp.url,
        whatsappConfigured: whatsapp.isConfigured,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/enquiries Error]", err);
    return NextResponse.json(
      { error: "Unable to process your booking enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
