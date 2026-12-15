"use client";

import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";

const EXPERIENCE_OPTIONS = [
  "Private Movie Screening",
  "Birthday Celebration",
  "Kitty Party",
  "Private Dining",
  "Anniversary Celebration",
  "Private Party",
];

const SPACE_OPTIONS = [
  "Any Available Space",
  "Cloudy Theatre",
  "Star Theatre",
  "Sky Theatre",
  "Party & Gaming Hall",
];

const TIME_SLOTS = [
  "Morning Matinee (10:30 AM – 1:30 PM)",
  "Afternoon Lounge (2:00 PM – 5:00 PM)",
  "Evening Prime (5:30 PM – 8:30 PM)",
  "Night Screening (9:00 PM – 12:00 AM)",
  "Late Private Slot (12:15 AM Onwards)",
  "Flexible / Custom Time",
];

interface SubmissionConfirmation {
  referenceCode: string;
  experience: string;
  preferredSpace: string;
  preferredDate: string;
  preferredTime: string;
  numberOfGuests: number;
  whatsappUrl: string;
}

export function BookingEnquiryForm({
  defaultExperience = "",
  defaultSpace = "",
}: {
  defaultExperience?: string;
  defaultSpace?: string;
}) {
  const today = new Date().toISOString().split("T")[0];
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [experience, setExperience] = useState(
    defaultExperience && EXPERIENCE_OPTIONS.includes(defaultExperience)
      ? defaultExperience
      : EXPERIENCE_OPTIONS[0]
  );
  const [preferredSpace, setPreferredSpace] = useState(
    defaultSpace && SPACE_OPTIONS.includes(defaultSpace)
      ? defaultSpace
      : SPACE_OPTIONS[0]
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[2]);
  const [numberOfGuests, setNumberOfGuests] = useState("2");
  const [specialRequirements, setSpecialRequirements] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] =
    useState<SubmissionConfirmation | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          mobileNumber,
          emailAddress,
          experience,
          preferredSpace,
          preferredDate,
          preferredTime,
          numberOfGuests: Number(numberOfGuests),
          specialRequirements,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please review your details and try again.");
        setSubmitting(false);
        return;
      }

      setConfirmation({
        referenceCode: data.enquiry.referenceCode,
        experience: data.enquiry.experience,
        preferredSpace: data.enquiry.preferredSpace || preferredSpace,
        preferredDate: data.enquiry.preferredDate,
        preferredTime: data.enquiry.preferredTime,
        numberOfGuests: data.enquiry.numberOfGuests,
        whatsappUrl: data.whatsappUrl,
      });
    } catch {
      setError("Network error while sending enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="rounded-3xl border border-crimson/25 bg-white p-8 text-center shadow-card sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-crimson">
          Enquiry Received · Availability Check Pending
        </p>
        <h3 className="mt-3 font-serif text-3xl font-semibold text-ink">
          Thank You, {fullName}
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slatecopy">
          Your booking enquiry has been recorded under reference{" "}
          <span className="font-bold text-cobalt">
            {confirmation.referenceCode}
          </span>
          . Our hospitality team will review suite availability and connect with
          you shortly to finalise your celebration.
        </p>

        <div className="mx-auto mt-7 max-w-md rounded-2xl border border-slate-200 bg-canvas p-5 text-left text-sm">
          <div className="flex justify-between border-b border-slate-200 py-2">
            <span className="text-slatecopy">Theatre / Hall</span>
            <span className="font-semibold text-ink">
              {confirmation.preferredSpace}
            </span>
          </div>
          <div className="flex justify-between border-b border-slate-200 py-2">
            <span className="text-slatecopy">Experience</span>
            <span className="font-semibold text-ink">
              {confirmation.experience}
            </span>
          </div>
          <div className="flex justify-between border-b border-slate-200 py-2">
            <span className="text-slatecopy">Preferred Date</span>
            <span className="font-semibold text-ink">
              {confirmation.preferredDate}
            </span>
          </div>
          <div className="flex justify-between border-b border-slate-200 py-2">
            <span className="text-slatecopy">Preferred Time</span>
            <span className="font-semibold text-ink">
              {confirmation.preferredTime}
            </span>
          </div>
          <div className="flex justify-between pt-2">
            <span className="text-slatecopy">Guests</span>
            <span className="font-semibold text-ink">
              {confirmation.numberOfGuests}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={confirmation.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-crimson-glow transition-colors hover:bg-crimson-dark sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            Fast-Track on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setConfirmation(null);
              setSpecialRequirements("");
            }}
            className="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:border-crimson hover:text-crimson sm:w-auto"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-10"
    >
      <div className="mb-8 border-b border-slate-100 pb-5">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-crimson">
          Private Availability Enquiry
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
          Reserve Your Private Moment
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slatecopy">
          Submit your preferred occasion and timing. Our team checks live suite
          availability and confirms bespoke packages directly with you.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-200 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:border-crimson focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="mobileNumber"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Mobile Number *
          </label>
          <input
            id="mobileNumber"
            type="tel"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-xl border border-slate-200 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:border-crimson focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="emailAddress"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Email Address (Optional)
          </label>
          <input
            id="emailAddress"
            type="email"
            value={emailAddress}
            onChange={(e) => setEmailAddress(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-200 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:border-crimson focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="experience"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Select Experience *
          </label>
          <select
            id="experience"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-canvas px-4 py-3 text-sm text-ink focus:border-crimson focus:bg-white focus:outline-none"
          >
            {EXPERIENCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="preferredDate"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Preferred Date *
          </label>
          <input
            id="preferredDate"
            type="date"
            required
            min={today}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-canvas px-4 py-3 text-sm text-ink focus:border-crimson focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="preferredTime"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Preferred Time *
          </label>
          <select
            id="preferredTime"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-canvas px-4 py-3 text-sm text-ink focus:border-crimson focus:bg-white focus:outline-none"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="preferredSpace"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Preferred Theatre / Hall *
          </label>
          <select
            id="preferredSpace"
            value={preferredSpace}
            onChange={(e) => setPreferredSpace(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-canvas px-4 py-3 text-sm text-ink focus:border-crimson focus:bg-white focus:outline-none"
          >
            {SPACE_OPTIONS.map((sp) => (
              <option key={sp} value={sp}>
                {sp}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="numberOfGuests"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Number of Guests *
          </label>
          <input
            id="numberOfGuests"
            type="number"
            min={1}
            max={200}
            required
            value={numberOfGuests}
            onChange={(e) => setNumberOfGuests(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-canvas px-4 py-3 text-sm text-ink focus:border-crimson focus:bg-white focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="specialRequirements"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
          >
            Special Requirements / Message
          </label>
          <textarea
            id="specialRequirements"
            rows={4}
            value={specialRequirements}
            onChange={(e) => setSpecialRequirements(e.target.value)}
            placeholder="Tell us about your celebration theme, cake preferences, movie choice, dining requests, or surprise plans..."
            className="w-full rounded-xl border border-slate-200 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:border-crimson focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-slatecopy">
          * Enquiry only — availability &amp; custom quote confirmed by our team.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-crimson px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-all duration-300 hover:bg-crimson-dark disabled:opacity-60 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              SEND BOOKING ENQUIRY
            </>
          )}
        </button>
      </div>
    </form>
  );
}
