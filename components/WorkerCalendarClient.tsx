"use client";

import { useState } from "react";
import WorkerCalendar from "@/components/WorkerCalendar";
import SoftCard from "@/components/SoftCard";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface WorkerCalendarPageProps {
    projectId: string;
    initialData: any;
    initialMonth: number;
    initialYear: number;
    projectStart: string | null;
    projectEnd: string | null;
}

export default function WorkerCalendarClient({ projectId, initialData, initialMonth, initialYear, projectStart, projectEnd }: WorkerCalendarPageProps) {
    const [month, setMonth] = useState(initialMonth);
    const [year, setYear] = useState(initialYear);
    const [workers, setWorkers] = useState(initialData);
    const [loading, setLoading] = useState(false);

    const handleMonthChange = async (newMonth: number, newYear: number) => {
        setLoading(true);
        setMonth(newMonth);
        setYear(newYear);

        const response = await fetch(`/api/workers/calendar?projectId=${projectId}&month=${newMonth}&year=${newYear}`);
        const data = await response.json();
        setWorkers(data);
        setLoading(false);
    };

    const handleAttendanceClick = async (workerId: string, date: string, currentStatus: string | null) => {
        const statusCycle = [null, "PRESENT", "ABSENT", "REST", "TRAVEL"];
        const currentIndex = statusCycle.indexOf(currentStatus);
        const nextStatus = statusCycle[(currentIndex + 1) % statusCycle.length];

        // Optimistic update
        setWorkers((prev: any[]) => prev.map(w => {
            if (w.workerId === workerId) {
                return {
                    ...w,
                    dailyAttendance: w.dailyAttendance.map((d: any) =>
                        d.date === date ? { ...d, status: nextStatus } : d
                    )
                };
            }
            return w;
        }));

        // Server update
        await fetch("/api/workers/attendance", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ workerId, date, status: nextStatus, projectId })
        });
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8 font-sans pb-20">
            <div className="flex items-center gap-4">
                <Link href={`/projects/${projectId}/workers`} className="p-2.5 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div>
                    <h2 className="text-2xl font-black text-[var(--foreground)] tracking-tight uppercase">Calendrier de Présence</h2>
                    <p className="text-xs font-black text-[var(--muted)] uppercase tracking-[0.2em]">Gestion du Personnel</p>
                </div>
            </div>

            <SoftCard>
                {loading ? (
                    <div className="py-20 text-center">
                        <p className="text-sm font-bold text-[var(--muted)]">Chargement...</p>
                    </div>
                ) : (
                    <WorkerCalendar
                        workers={workers}
                        month={month}
                        year={year}
                        onMonthChange={handleMonthChange}
                        onAttendanceClick={handleAttendanceClick}
                        projectStart={projectStart}
                        projectEnd={projectEnd}
                    />
                )}
            </SoftCard>
        </div>
    );
}
