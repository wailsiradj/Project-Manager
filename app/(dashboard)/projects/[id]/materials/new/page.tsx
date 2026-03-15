import { createMaterialDelivery } from "@/lib/actions/materials";
import { getProject } from "@/lib/actions/projects";
import { redirect, notFound } from "next/navigation";
import SoftCard from "@/components/SoftCard";
import { ArrowLeft, Box, Truck, Calendar, MapPin, Package } from "lucide-react";
import Link from "next/link";

export default async function NewMaterialDeliveryPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await getProject(id);

    if (!project) notFound();

    async function handleAction(formData: FormData) {
        "use server";
        await createMaterialDelivery(id, formData);
        redirect(`/projects/${id}`);
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8 font-sans pb-20 animate-in fade-in duration-500">
            <div className="flex items-center gap-4">
                <Link href={`/projects/${id}`} className="p-2.5 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all dark:text-white">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div>
                    <h2 className="text-2xl font-black text-[var(--foreground)] tracking-tight uppercase">Logistique Matérielle</h2>
                    <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em]">Nœud d'Arrivée d'Approvisionnement</p>
                </div>
            </div>

            <SoftCard title="Nœud de Destination" className="bg-blue-600 text-white border-none shadow-blue-500/20">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Actif Destinataire</p>
                <h3 className="text-xl font-black mt-1 uppercase truncate">{project.title}</h3>
                <div className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-80">
                    <MapPin className="h-3 w-3" /> {project.site_location || 'SITE NON DÉFINI'}
                </div>
            </SoftCard>

            <SoftCard>
                <form action={handleAction} className="space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="description" className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Description de l'Actif</label>
                        <div className="relative group">
                            <Package className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                            <input type="text" name="description" id="description" placeholder="ex: Pompes Industrielles, Vannes de Contrôle" required className="sona-input pl-12 font-black" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="reference" className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Référence Logistique (REF-LOG)</label>
                            <input type="text" name="reference" id="reference" placeholder="ex: BL-2026-XXXX" required className="sona-input font-black uppercase" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="delivery_date" className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Horodatage d'Arrivée</label>
                            <div className="relative group">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input type="date" name="delivery_date" id="delivery_date" defaultValue={new Date().toISOString().split('T')[0]} required className="sona-input pl-12 font-black cursor-pointer" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-black/5 dark:border-white/5">
                        <div className="space-y-2">
                            <label htmlFor="quantity" className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Volume Arrivé</label>
                            <input type="number" step="0.01" name="quantity" id="quantity" required className="sona-input font-black" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="unit" className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Unité de Mesure</label>
                            <select name="unit" id="unit" className="sona-input font-black cursor-pointer appearance-none" required>
                                <option value="Units">Unités (Comptage)</option>
                                <option value="Meters">Mètres (Longueur)</option>
                                <option value="kg">Kilogrammes (Poids)</option>
                                <option value="Liteters">Litres (Volume)</option>
                                <option value="Tons">Tonnes (Poids)</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-8 flex justify-center">
                        <button type="submit" className="sona-button-primary w-full py-4 text-lg flex items-center justify-center gap-3">
                            <Truck className="h-5 w-5" />
                            Authentifier l'Arrivée du Nœud
                        </button>
                    </div>
                </form>
            </SoftCard>
        </div>
    );
}
