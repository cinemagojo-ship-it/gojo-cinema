import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readDatabase, updateEnquiry } from "@/lib/db";
import { EnquiryStatus } from "@/lib/types";

const VALID_STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Confirmed",
  "Completed",
  "Cancelled",
];

export async function GET(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await readDatabase();
  const { searchParams } = new URL(req.url);
  const experienceFilter = searchParams.get("experience") || "";
  const dateFilter = searchParams.get("date") || "";
  const statusFilter = searchParams.get("status") || "";

  let enquiries = db.enquiries;
  if (experienceFilter) {
    enquiries = enquiries.filter((e) => e.experience === experienceFilter);
  }
  if (dateFilter) {
    enquiries = enquiries.filter((e) => e.preferredDate === dateFilter);
  }
  if (statusFilter) {
    enquiries = enquiries.filter((e) => e.status === statusFilter);
  }

  return NextResponse.json({ enquiries });
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "");
    const status = body.status as EnquiryStatus | undefined;
    const notes = typeof body.notes === "string" ? body.notes : undefined;

    if (!id) {
      return NextResponse.json({ error: "Enquiry id is required." }, { status: 400 });
    }
    if (status && !VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
    }

    const updated = await updateEnquiry(id, { status, notes });
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, enquiry: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
