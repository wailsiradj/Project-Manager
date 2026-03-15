import { NextRequest, NextResponse } from "next/server";
import { getProjectCalendar } from "@/lib/actions/worker-calendar";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const projectId = searchParams.get("projectId");
  const monthParam = searchParams.get("month");
  const yearParam = searchParams.get("year");

  if (!projectId || !monthParam || !yearParam) {
    return NextResponse.json(
      { error: "Missing projectId, month, or year" },
      { status: 400 }
    );
  }

  const month = Number(monthParam);
  const year = Number(yearParam);

  if (!Number.isFinite(month) || !Number.isFinite(year)) {
    return NextResponse.json(
      { error: "Invalid month or year" },
      { status: 400 }
    );
  }

  const data = await getProjectCalendar(projectId, month, year);

  return NextResponse.json(data);
}

