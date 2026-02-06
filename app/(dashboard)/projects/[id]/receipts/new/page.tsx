import { createReceipt } from "@/lib/actions/receipts";
import { getProject } from "@/lib/actions/projects";
import { redirect, notFound } from "next/navigation";
import ReceiptForm from "@/components/ReceiptForm";
import SoftCard from "@/components/SoftCard";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function NewReceiptPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await getProject(id);

    if (!project) notFound();
    if (!project.contract || project.contract.status !== 'SIGNED') {
        redirect(`/projects/${id}`);
    }

    const previousBilled = project.receipts.reduce((sum: number, r: any) => sum + r.global_price, 0);

    async function handleAction(formData: FormData, tasks: any[]) {
        "use server";
        await createReceipt(id, formData, tasks);
        redirect(`/projects/${id}`);
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 font-sans pb-20 animate-in fade-in duration-500">
            <div className="flex items-center gap-4">
                <Link href={`/projects/${id}`} className="p-2.5 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all dark:text-white">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div>
                    <h2 className="text-2xl font-black text-[var(--foreground)] tracking-tight uppercase">Émettre une Certification</h2>
                    <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em]">Évaluation Mensuelle des Progrès (PV)</p>
                </div>
            </div>

            <div className="p-6 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/20 text-white">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Actif Stratégique</p>
                        <h3 className="text-xl font-black truncate max-w-lg">{project.title}</h3>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Nœud Fournisseur</p>
                        <h3 className="text-lg font-black">{project.contract.supplier}</h3>
                    </div>
                </div>
            </div>

            <ReceiptForm
                projectId={id}
                contractTotal={project.contract.total_price}
                previousBilled={previousBilled}
                onSubmit={handleAction}
            />
        </div>
    );
}
