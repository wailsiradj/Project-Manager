import { createProject } from "@/lib/actions/projects";
import { redirect } from "next/navigation";
import SoftCard from "@/components/SoftCard";
import { ArrowLeft, Briefcase, MapPin, Calendar, DollarSign } from "lucide-react";
import Link from "next/link";

export default function NewProjectPage() {
    async function handleAction(formData: FormData) {
        "use server";
        await createProject(formData);
        redirect("/projects");
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8 font-sans pb-20 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center gap-4">
                <Link href="/projects" className="p-2.5 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all dark:text-white">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div>
                    <h2 className="text-2xl font-black text-[var(--foreground)] tracking-tight uppercase">Initiate Asset</h2>
                    <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em]">Project Initialization Protocol</p>
                </div>
            </div>

            <SoftCard>
                <form action={handleAction} className="space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="title" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Asset Title</label>
                        <input
                            type="text"
                            name="title"
                            id="title"
                            placeholder="e.g. SON-PRJ-ALG-2026-001"
                            required
                            className="sona-input !text-lg font-black tracking-tight"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="object" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Operational Scope (Object)</label>
                        <textarea
                            name="object"
                            id="object"
                            rows={4}
                            placeholder="Detail the industrial scope, technical requirements, and node objectives..."
                            required
                            className="sona-input font-bold leading-relaxed py-4"
                        ></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="site_location" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Deployment Site</label>
                            <div className="relative group">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500" />
                                <input
                                    type="text"
                                    name="site_location"
                                    id="site_location"
                                    placeholder="e.g. Hassi Messaoud"
                                    required
                                    className="sona-input pl-12 font-black"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="planned_start_date" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Planned Commencement</label>
                            <div className="relative group">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500" />
                                <input
                                    type="date"
                                    name="planned_start_date"
                                    id="planned_start_date"
                                    className="sona-input pl-12 font-black"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="total_estimated_price" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Preliminary Budget Allocation (DZD)</label>
                            <div className="relative group">
                                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500" />
                                <input
                                    type="number"
                                    step="0.01"
                                    name="total_estimated_price"
                                    id="total_estimated_price"
                                    className="sona-input pl-12 font-black"
                                    placeholder="Optional Entry"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="duration" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Cycle Duration (Months)</label>
                            <input
                                type="number"
                                name="duration"
                                id="duration"
                                required
                                className="sona-input font-black"
                                placeholder="Months"
                            />
                        </div>
                    </div>

                    <div className="pt-8 flex flex-col items-center gap-4">
                        <button type="submit" className="sona-button-primary w-full py-4 flex items-center justify-center gap-3 text-lg">
                            <Briefcase className="h-5 w-5" />
                            Initialize Project as DRAFT
                        </button>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center px-10">
                            Note: Initializing a project establishes a persistent record. Financial actions remain disabled until a strategic contract is authenticated and signed.
                        </p>
                    </div>
                </form>
            </SoftCard>
        </div>
    );
}
