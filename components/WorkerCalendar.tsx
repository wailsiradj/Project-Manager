"use client";

import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface WorkerAttendance {
    workerId: string;
    workerName: string;
    position: string;
    dailyAttendance: {
        date: string;
        status: string | null; // PRESENT, ABSENT, REST, TRAVEL, null
    }[];
}

interface WorkerCalendarProps {
    workers: WorkerAttendance[];
    month: number;
    year: number;
    onMonthChange: (month: number, year: number) => void;
    onAttendanceClick: (workerId: string, date: string, currentStatus: string | null) => void;
    projectStart: string | null;
    projectEnd: string | null;
}

export default function WorkerCalendar({ workers, month, year, onMonthChange, onAttendanceClick, projectStart, projectEnd }: WorkerCalendarProps) {
    const daysInMonth = new Date(year, month, 0).getDate();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    const projectStartDate = projectStart ? new Date(projectStart) : null;
    const projectEndDate = projectEnd ? new Date(projectEnd) : null;

    const isWithinProjectRange = (dateStr: string) => {
        const d = new Date(dateStr);
        if (projectStartDate && d < projectStartDate) return false;
        if (projectEndDate && d > projectEndDate) return false;
        return true;
    };

    const handlePrevMonth = () => {
        if (month === 1) {
            onMonthChange(12, year - 1);
        } else {
            onMonthChange(month - 1, year);
        }
    };

    const handleNextMonth = () => {
        if (month === 12) {
            onMonthChange(1, year + 1);
        } else {
            onMonthChange(month + 1, year);
        }
    };

    const getStatusColor = (status: string | null) => {
        switch (status) {
            case "PRESENT": return "bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30";
            case "ABSENT": return "bg-red-500/20 text-red-700 dark:text-red-400 border-red-500/30";
            case "REST": return "bg-gray-500/20 text-gray-700 dark:text-gray-400 border-gray-500/30";
            case "TRAVEL": return "bg-blue-500/20 text-blue-700 dark:text-blue-400 border-blue-500/30";
            default: return "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700";
        }
    };

    const getStatusAbbr = (status: string | null) => {
        switch (status) {
            case "PRESENT": return "✓";
            case "ABSENT": return "✗";
            case "REST": return "R";
            case "TRAVEL": return "T";
            default: return "—";
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <CalendarIcon className="h-6 w-6 text-blue-500" />
                    <h2 className="text-xl font-black text-[var(--foreground)] uppercase tracking-tight">
                        {new Date(year, month - 1).toLocaleString('default', { month: 'long', year: 'numeric' })}
                    </h2>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={handlePrevMonth} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button onClick={handleNextMonth} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>
            </div>

            {/* Legend */}
            <div className="flex gap-4 text-xs font-bold uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-green-500/20 border border-green-500/30"></span> Présent</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-red-500/20 border border-red-500/30"></span> Absent</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-gray-500/20 border border-gray-500/30"></span> Repos</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-blue-500/20 border border-blue-500/30"></span> Voyage</span>
            </div>

            {/* Calendar Grid */}
            <div className="overflow-x-auto scrollbar-thin">
                <div className="min-w-max">
                    {/* Day Headers */}
                    <div className="flex gap-px mb-px bg-slate-200 dark:bg-slate-700 p-px rounded-t-xl">
                        <div className="w-48 bg-slate-100 dark:bg-slate-800 p-3 text-xs font-black uppercase tracking-widest text-[var(--muted)] rounded-tl-xl">
                            Travailleur
                        </div>
                        {days.map(day => (
                            <div key={day} className="w-12 bg-slate-100 dark:bg-slate-800 p-3 text-center text-xs font-black text-[var(--muted)]">
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Worker Rows */}
                    {workers.map((worker, idx) => (
                        <div key={worker.workerId} className={cn("flex gap-px bg-slate-200 dark:bg-slate-700 p-px", idx === workers.length - 1 && "rounded-b-xl")}>
                            <div className={cn("w-48 bg-[var(--card)] p-3 flex items-center gap-2", idx === workers.length - 1 && "rounded-bl-xl")}>
                                <User className="h-4 w-4 text-blue-500 shrink-0" />
                                <div className="min-w-0">
                                    <p className="text-sm font-black text-[var(--foreground)] truncate">{worker.workerName}</p>
                                    <p className="text-xs font-bold text-[var(--muted)] uppercase tracking-tight truncate">{worker.position}</p>
                                </div>
                            </div>
                            {worker.dailyAttendance.map((day, dayIdx) => {
                                const inRange = isWithinProjectRange(day.date);
                                return (
                                    <button
                                        key={dayIdx}
                                        type="button"
                                        disabled={!inRange}
                                        onClick={() => inRange && onAttendanceClick(worker.workerId, day.date, day.status)}
                                        className={cn(
                                            "w-12 bg-[var(--card)] p-2 text-center text-sm font-black border transition-all",
                                            getStatusColor(day.status),
                                            inRange && "hover:scale-105",
                                            !inRange && "opacity-30 cursor-not-allowed bg-slate-900/20 dark:bg-slate-900/20 border-dashed",
                                            idx === workers.length - 1 && dayIdx === worker.dailyAttendance.length - 1 && "rounded-br-xl"
                                        )}
                                    >
                                        {getStatusAbbr(day.status)}
                                    </button>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
