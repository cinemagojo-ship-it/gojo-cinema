import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readDatabase } from "@/lib/db";
import { buildBookingsWorkbookBuffer } from "@/lib/excel";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await readDatabase();
  const buffer = buildBookingsWorkbookBuffer(db.enquiries);

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition":
        'attachment; filename="gojo-cinema-bookings.xlsx"',
      "Cache-Control": "no-store",
    },
  });
}
