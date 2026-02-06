import { getWorker, logAttendance } from "@/lib/actions/workers";
import SoftCard from "@/components/SoftCard";
import { ArrowLeft, Calendar, CheckCircle2, XCircle, Coffee, Briefcase, User } from "lucide-react";
import Link from "next/link";
import { formatDate, cn } from "@/lib/utils";
import { notFound } from "next/navigation";

export default async function WorkerDetailsPage({ params }: { params: Promise<{ id: string, workerId: string }> }) {
    const { id, workerId } = await params;
    const assignment = await getWorker(workerId);

    if (!assignment) notFound();

    async function handleAttendance(formData: FormData) {
        "use server";
        await logAttendance(assignment!.id, formData);
    }

    return (
        <div className="space-y-8 font-sans pb-20 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center gap-4">
                <Link href={`/projects/${id}/workers`} className="p-2.5 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all dark:text-white">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div>
                    <h2 className="text-2xl font-black text-[var(--foreground)] tracking-tight uppercase">{assignment.worker.firstName} {assignment.worker.lastName}</h2>
                    <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em]">{assignment.worker.position} • {assignment.shiftPattern}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Attendance Logger */}
                <div className="lg:col-span-2 space-y-6">
                    <SoftCard title="Daily Presence Log" description="Record attendance for today">
                        <form action={handleAttendance} className="flex flex-col sm:flex-row items-end gap-4 p-4 bg-slate-50 dark:bg-slate-800/20 rounded-xl border border-black/5 dark:border-white/5">
                            <div className="space-y-2 flex-1 w-full">
                                <label className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1">Date</label>
                                <input type="date" name="date" required defaultValue={new Date().toISOString().split('T')[0]} className="sona-input font-black" />
                            </div>
                            <div className="space-y-2 flex-1 w-full">
                                <label className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1">Status</label>
                                <select name="status" className="sona-input font-black appearance-none">
                                    <option value="PRESENT">Present (Full Day)</option>
                                    <option value="ABSENT">Absent</option>
                                    <option value="REST">Rest Recuperation</option>
                                    <option value="TRAVEL">Travel / Transit</option>
                                </select>
                            </div>
                            <button className="sona-button-primary w-full sm:w-auto">
                                Log Entry
                            </button>
                        </form>

                        <div className="mt-8 space-y-4">
                            <h4 className="text-sm font-black text-[var(--foreground)] uppercase tracking-wide">Recent History</h4>
                            <div className="space-y-2">
                                {assignment.attendances.length === 0 ? (
                                    <p className="text-xs text-[var(--muted)] italic">No records found.</p>
                                ) : (
                                    assignment.attendances.map((rec: any) => (
                                        <div key={rec.id} className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-lg border border-black/5 dark:border-white/5">
                                            <span className="text-xs font-bold font-mono text-[var(--muted)]">{formatDate(rec.date)}</span>
                                            <span className={cn(
                                                "text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-md",
                                                rec.status === 'PRESENT' ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                                                    rec.status === 'ABSENT' ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" :
                                                        "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                                            )}>{rec.status}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </SoftCard>
                </div>

                {/* Worker Stats */}
                <div className="space-y-6">
                    <SoftCard title="Profile Overview">
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-2 border-b border-black/5">
                                <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Cost Rate</span>
                                <span className="font-black">{assignment.worker.dailyRate} DZD/Day</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-black/5">
                                <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Deploy Date</span>
                                <span className="font-black">{formatDate(assignment.startDate)}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-black/5">
                                <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Rotation</span>
                                <span className="font-black">{assignment.shiftPattern}</span>
                            </div>
                        </div>
                    </SoftCard>
                </div>
            </div>
        </div>
    );
}
