import { getProject, updateProject } from "@/lib/actions/projects";
import { notFound, redirect } from "next/navigation";
import SoftCard from "@/components/SoftCard";
import { ArrowLeft, Briefcase, MapPin, Calendar, DollarSign, Save } from "lucide-react";
import Link from "next/link";
import { formatDate } from "date-fns";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await getProject(id);

    if (!project) {
        notFound();
    }

    async function handleUpdate(formData: FormData) {
        "use server";
        await updateProject(id, formData);
        redirect(`/projects/${id}`);
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8 font-sans pb-20 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center gap-4">
                <Link href={`/projects/${id}`} className="p-2.5 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all dark:text-white">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div>
                    <h2 className="text-2xl font-black text-[var(--foreground)] tracking-tight uppercase">Modifier la Configuration</h2>
                    <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em]">Projet: {project.title}</p>
                </div>
            </div>

            <SoftCard>
                <form action={handleUpdate} className="space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="title" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Titre de l'Actif</label>
                        <input
                            type="text"
                            name="title"
                            id="title"
                            defaultValue={project.title}
                            required
                            className="sona-input !text-lg font-black tracking-tight"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="object" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Portée Opérationnelle (Objet)</label>
                        <textarea
                            name="object"
                            id="object"
                            rows={4}
                            defaultValue={project.object}
                            required
                            className="sona-input font-bold leading-relaxed py-4"
                        ></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="site_location" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Site de Déploiement</label>
                            <div className="relative group">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500" />
                                <input
                                    type="text"
                                    name="site_location"
                                    id="site_location"
                                    defaultValue={project.site_location || ''}
                                    required
                                    className="sona-input pl-12 font-black"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="planned_start_date" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Début Prévu</label>
                            <div className="relative group">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500" />
                                <input
                                    type="date"
                                    name="planned_start_date"
                                    id="planned_start_date"
                                    defaultValue={project.planned_start_date ? project.planned_start_date.toISOString().split('T')[0] : ''}
                                    className="sona-input pl-12 font-black"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="total_estimated_price" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Budget Préliminaire (DZD)</label>
                            <div className="relative group">
                                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500" />
                                <input
                                    type="number"
                                    step="0.01"
                                    name="total_estimated_price"
                                    id="total_estimated_price"
                                    defaultValue={project.total_estimated_price || ''}
                                    className="sona-input pl-12 font-black"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="duration" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Durée du Cycle (Mois)</label>
                            <input
                                type="number"
                                name="duration"
                                id="duration"
                                defaultValue={project.duration}
                                required
                                className="sona-input font-black"
                            />
                        </div>
                    </div>

                    <div className="pt-8 flex flex-col items-center gap-4">
                        <button type="submit" className="sona-button-primary w-full py-4 flex items-center justify-center gap-3 text-lg bg-green-600 hover:bg-green-700 shadow-green-500/20">
                            <Save className="h-5 w-5" />
                            Enregistrer les Modifications
                        </button>
                    </div>
                </form>
            </SoftCard>
        </div>
    );
}
