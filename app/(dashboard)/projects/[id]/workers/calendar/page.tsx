import { getProjectCalendar } from "@/lib/actions/worker-calendar";
import { getProject } from "@/lib/actions/projects";
import WorkerCalendarClient from "@/components/WorkerCalendarClient";

export default async function WorkerCalendarPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await getProject(id);

    // Determine project start and end based on official start / planned start / contract
    const baseStart =
        project?.official_start_date ??
        project?.planned_start_date ??
        project?.contract?.signed_date ??
        null;

    let projectStart: Date | null = baseStart ? new Date(baseStart) : null;
    let projectEnd: Date | null = null;

    const durationMonths = project?.duration ?? project?.contract?.duration ?? 0;

    if (projectStart && durationMonths > 0) {
        projectEnd = new Date(projectStart);
        projectEnd.setMonth(projectEnd.getMonth() + durationMonths);
    }

    const initialDate = projectStart ?? new Date();
    const month = initialDate.getMonth() + 1;
    const year = initialDate.getFullYear();

    const calendarData = await getProjectCalendar(id, month, year);

    return (
        <WorkerCalendarClient
            projectId={id}
            initialData={calendarData}
            initialMonth={month}
            initialYear={year}
            projectStart={projectStart?.toISOString() ?? null}
            projectEnd={projectEnd?.toISOString() ?? null}
        />
    );
}
