import { NextResponse } from "next/server";
import { getPublicSiteData } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getPublicSiteData();
  return NextResponse.json(data);
}
