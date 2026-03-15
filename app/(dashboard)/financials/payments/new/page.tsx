import { createPayment } from "@/lib/actions/payments";
import { redirect } from "next/navigation";
import SoftCard from "@/components/SoftCard";
import { ArrowLeft, CreditCard, DollarSign } from "lucide-react";
import Link from "next/link";
import prisma from "@/lib/prisma";

export default async function NewPaymentPage({ searchParams }: { searchParams: Promise<{ receiptId: string }> }) {
    const { receiptId } = await searchParams;

    const receipt = await prisma.receipt.findUnique({
        where: { id: receiptId },
        include: { project: true }
    });

    if (!receipt) {
        return <div>Receipt not found</div>;
    }

    async function handleAction(formData: FormData) {
        "use server";
        await createPayment(receiptId, formData);
        redirect(`/financials`);
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8 font-sans">
            <div className="flex items-center gap-4">
                <Link href="/financials" className="soft-button-secondary p-2 shadow-none hover:shadow-soft">
                    <ArrowLeft className="h-5 w-5 text-slate-500" />
                </Link>
                <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">Enregistrer un Paiement</h2>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Trésorerie / Flux de Trésorerie</p>
                </div>
            </div>

            <SoftCard>
                <div className="mb-8 p-4 bg-slate-50 rounded-2xl ring-1 ring-black/5 flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Montant Facturé</p>
                        <p className="text-xl font-black text-slate-800">{receipt.project.title}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Échéance {receipt.month}/{receipt.year}</p>
                        <p className="text-xl font-black text-blue-600">{new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(receipt.global_price)}</p>
                    </div>
                </div>

                <form action={handleAction} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                            <label htmlFor="reference" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Référence de Paiement</label>
                            <input type="text" name="reference" id="reference" placeholder="ex: CHQ-123456" required className="soft-input font-bold" />
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="payment_date" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Date de Paiement</label>
                            <input type="date" name="payment_date" id="payment_date" required className="soft-input font-bold" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                            <label htmlFor="amount" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Montant du Paiement (DZD)</label>
                            <input type="number" step="0.01" name="amount" id="amount" defaultValue={receipt.global_price} required className="soft-input font-bold" />
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="method" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Méthode de Paiement</label>
                            <select name="method" id="method" className="soft-input font-bold appearance-none bg-no-repeat bg-[right_1rem_center] bg-[length:1em_1em]" required>
                                <option value="Bank Transfer">Virement Bancaire</option>
                                <option value="Check">Chèque</option>
                                <option value="Cash">Espèces</option>
                                <option value="Credit Card">Carte de Crédit</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button type="submit" className="soft-button-primary flex items-center gap-2">
                            <CreditCard className="h-4 w-4" />
                            Enregistrer le Paiement
                        </button>
                    </div>
                </form>
            </SoftCard>
        </div>
    );
}
