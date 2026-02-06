import { getProjectCalendar } from "@/lib/actions/worker-calendar";
import WorkerCalendarClient from "@/components/WorkerCalendarClient";

export default async function WorkerCalendarPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const currentDate = new Date();
    const month = currentDate.getMonth() + 1;
    const year = currentDate.getFullYear();

    const calendarData = await getProjectCalendar(id, month, year);

    return <WorkerCalendarClient projectId={id} initialData={calendarData} initialMonth={month} initialYear={year} />;
}
