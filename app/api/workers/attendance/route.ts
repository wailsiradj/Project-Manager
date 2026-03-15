import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  const workerId: string | undefined = body?.workerId;
  const projectId: string | undefined = body?.projectId;
  const dateString: string | undefined = body?.date;
  const status: string | null | undefined = body?.status ?? null;

  if (!workerId || !projectId || !dateString) {
    return NextResponse.json(
      { error: "workerId, projectId and date are required" },
      { status: 400 }
    );
  }

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }

  // Find the contract for this project
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: { contract: true },
  });

  if (!project?.contract) {
    return NextResponse.json(
      { error: "No contract found for this project" },
      { status: 400 }
    );
  }

  // Enforce project duration window when defined
  const baseStart =
    project.official_start_date ??
    project.planned_start_date ??
    project.contract?.signed_date ??
    null;

  if (baseStart) {
    const projectStart = new Date(baseStart);
    const durationMonths = project.duration ?? project.contract?.duration ?? 0;

    let projectEnd: Date | null = null;
    if (durationMonths > 0) {
      projectEnd = new Date(projectStart);
      projectEnd.setMonth(projectEnd.getMonth() + durationMonths);
    }

    if (date < projectStart || (projectEnd && date > projectEnd)) {
      return NextResponse.json(
        { error: "Date is outside the defined project duration window" },
        { status: 400 }
      );
    }
  }

  // Find the worker assignment (unique per worker + contract)
  const assignment = await prisma.workerAssignment.findUnique({
    where: {
      workerId_contractId: {
        workerId,
        contractId: project.contract.id,
      },
    },
  });

  if (!assignment) {
    return NextResponse.json(
      { error: "No assignment found for this worker on the project" },
      { status: 400 }
    );
  }

  // If status is null, clear any existing record for that day
  if (!status) {
    try {
      await prisma.attendance.delete({
        where: {
          assignmentId_date: {
            assignmentId: assignment.id,
            date,
          },
        },
      });
    } catch {
      // ignore if nothing to delete
    }

    return NextResponse.json({ ok: true, status: null });
  }

  // Otherwise upsert the status for the day
  await prisma.attendance.upsert({
    where: {
      assignmentId_date: {
        assignmentId: assignment.id,
        date,
      },
    },
    update: { status },
    create: {
      assignmentId: assignment.id,
      date,
      status,
    },
  });

  return NextResponse.json({ ok: true, status });
}

