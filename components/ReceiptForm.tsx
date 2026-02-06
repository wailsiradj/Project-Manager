"use client"

import { useState, useMemo } from "react"
import SoftCard from "@/components/SoftCard";
import { Plus, Trash2, Receipt as ReceiptIcon, Calendar, CheckSquare, Info } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";

interface TaskInput {
    name: string;
    price: number;
    progress: number;
}

interface ReceiptFormProps {
    projectId: string;
    contractTotal: number;
    previousBilled: number;
    onSubmit: (formData: FormData, tasks: TaskInput[]) => Promise<void>;
}

export default function ReceiptForm({ projectId, contractTotal, previousBilled, onSubmit }: ReceiptFormProps) {
    const [tasks, setTasks] = useState<TaskInput[]>([
        { name: "", price: 0, progress: 0 }
    ]);
    const [loading, setLoading] = useState(false);

    const addTask = () => {
        setTasks([...tasks, { name: "", price: 0, progress: 0 }]);
    };

    const removeTask = (index: number) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    const updateTask = (index: number, field: keyof TaskInput, value: string | number) => {
        const newTasks = [...tasks];
        newTasks[index] = { ...newTasks[index], [field]: value };
        setTasks(newTasks);
    };

    const remainingBudget = contractTotal - previousBilled;
    const allTasksFinished = useMemo(() => tasks.length > 0 && tasks.every(t => t.progress === 100), [tasks]);

    const estimatedAmount = useMemo(() => {
        if (allTasksFinished) return remainingBudget;
        return tasks.reduce((s, t) => s + (t.price * t.progress / 100), 0);
    }, [tasks, allTasksFinished, remainingBudget]);

    const isOverbilling = estimatedAmount > (remainingBudget + 0.01);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isOverbilling) {
            alert("Surfacturation détectée ! La certification dépasse le solde restant du contrat.");
            return;
        }
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        try {
            await onSubmit(formData, tasks);
        } catch (error: any) {
            alert(error.message || "Erreur lors de la création du reçu.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 font-sans animate-in fade-in duration-500">
            <SoftCard title="Contexte de Certification" description="Identification Administrative">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Référence (ID PV)</label>
                        <div className="relative group">
                            <ReceiptIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                            <input type="text" name="receipt_id" placeholder="PV-ALG-26-001" required className="sona-input pl-12 font-black" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Période de Rapport</label>
                        <div className="flex gap-2">
                            <select name="month" className="sona-input font-black cursor-pointer appearance-none" required defaultValue={new Date().getMonth() + 1}>
                                {Array.from({ length: 12 }, (_, i) => (
                                    <option key={i + 1} value={i + 1}>{new Date(0, i).toLocaleString('fr-FR', { month: 'long' })}</option>
                                ))}
                            </select>
                            <input type="number" name="year" defaultValue={new Date().getFullYear()} className="sona-input font-black w-24" required />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Date d'Exécution</label>
                        <div className="relative group">
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                            <input type="date" name="date" required className="sona-input pl-12 font-black cursor-pointer" />
                        </div>
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/20 rounded-2xl border border-black/5 dark:border-white/5">
                        <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">Valeur Totale du Contrat</p>
                        <p className="text-lg font-black text-[var(--foreground)]">{formatCurrency(contractTotal)}</p>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/20 rounded-2xl border border-black/5 dark:border-white/5">
                        <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">Engagement Restant</p>
                        <p className="text-lg font-black text-blue-600 dark:text-blue-400">{formatCurrency(remainingBudget)}</p>
                    </div>
                </div>
            </SoftCard>

            <SoftCard
                title="Évaluation de la Progression"
                description="Tâches détaillées certifiées par mois"
                actions={
                    <button type="button" onClick={addTask} className="sona-button-primary !py-2 !px-4 text-[9px] uppercase font-black tracking-widest flex items-center gap-1.5 bg-blue-500/10 !text-blue-500 !shadow-none hover:bg-blue-500 hover:!text-white transition-all">
                        <Plus className="h-3 w-3" /> Ajouter un Nœud d'Évaluation
                    </button>
                }
            >
                <div className="space-y-4">
                    {tasks.map((task, index) => (
                        <div key={index} className="p-5 bg-white dark:bg-slate-800/40 rounded-2xl border border-black/5 dark:border-white/5 flex flex-col md:flex-row gap-5 items-end transition-all hover:border-blue-500/20">
                            <div className="flex-1 space-y-2 w-full">
                                <label className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Spécification de la Tâche</label>
                                <input
                                    type="text"
                                    value={task.name}
                                    onChange={(e) => updateTask(index, 'name', e.target.value)}
                                    placeholder="ex: Stabilisation du Nœud, Levé Topographique"
                                    className="sona-input bg-slate-50 dark:bg-slate-900"
                                    required
                                />
                            </div>
                            <div className="w-full md:w-48 space-y-2">
                                <label className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Valeur de Base (DZD)</label>
                                <input
                                    type="number"
                                    value={task.price}
                                    onChange={(e) => updateTask(index, 'price', parseFloat(e.target.value))}
                                    className="sona-input bg-slate-50 dark:bg-slate-900 font-black"
                                    required
                                />
                            </div>
                            <div className="w-full md:w-36 space-y-2">
                                <label className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Progression (%)</label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={task.progress}
                                    onChange={(e) => updateTask(index, 'progress', parseInt(e.target.value))}
                                    className="sona-input bg-slate-50 dark:bg-slate-900 font-black text-blue-500"
                                    required
                                />
                            </div>
                            {tasks.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeTask(index)}
                                    className="p-3 text-red-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                {allTasksFinished && (
                    <div className="mt-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-3">
                        <Info className="h-5 w-5 text-emerald-500 shrink-0" />
                        <p className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">
                            Règle d'Entreprise Activée : Toutes les tâches marquées à 100%. Le système certifiera l'intégralité du solde restant du contrat.
                        </p>
                    </div>
                )}

                <div className="mt-10 pt-8 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex flex-col gap-1 items-center md:items-start">
                        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Valeur Certifiée Nette</p>
                        <p className={cn(
                            "text-3xl font-black tracking-tighter",
                            isOverbilling ? "text-red-500" : "text-[var(--foreground)]"
                        )}>
                            {formatCurrency(estimatedAmount)}
                        </p>
                        {isOverbilling && <p className="text-[9px] font-black text-red-500 uppercase">Limite Dépassée de {formatCurrency(estimatedAmount - remainingBudget)}</p>}
                    </div>
                    <button
                        type="submit"
                        disabled={loading || isOverbilling}
                        className={cn(
                            "sona-button-primary px-12 py-4 h-auto text-lg flex items-center justify-center gap-2 min-w-[280px]",
                            (loading || isOverbilling) && "opacity-50 cursor-not-allowed scale-100"
                        )}
                    >
                        {loading ? "Validation des Nœuds..." : (
                            <><CheckSquare className="h-5 w-5" /> Authentifier & Émettre le PV</>
                        )}
                    </button>
                </div>
            </SoftCard>
        </form>
    )
}
