import { getDashboardStats } from "@/lib/actions/dashboard";
export const dynamic = 'force-dynamic';
import { formatCurrency, cn } from "@/lib/utils";
import BillingChart from "@/components/BillingChart";
import SoftCard from "@/components/SoftCard";
import {
    Activity,
    BarChart as BarChartIcon,
    Briefcase,
    DollarSign,
    TrendingUp,
    AlertCircle,
    Clock,
    Zap,
    ShieldCheck,
    Users
} from "lucide-react";

export default async function DashboardPage() {
    const stats = await getDashboardStats();

    const kpis = [
        { name: 'Actifs Gérés', value: stats.totalProjects, icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { name: 'Nœuds Actifs', value: stats.activeProjects, icon: Zap, color: 'text-amber-500', bg: 'bg-amber-500/10' },
        { name: 'Capital Engagé', value: formatCurrency(stats.totalContractValue), icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
        { name: 'Facturations Certifiées', value: formatCurrency(stats.totalBilledAmount), icon: BarChartIcon, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    ];

    return (
        <div className="space-y-10 font-sans pb-10 animate-in fade-in duration-700">
            {/* KPI Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {kpis.map((kpi) => (
                    <div key={kpi.name} className="soft-card p-6 flex flex-col justify-between h-40 group relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                            <kpi.icon className="h-20 w-20" />
                        </div>
                        <div className="flex items-center justify-between relative z-10">
                            <div className={cn("p-2.5 rounded-xl transition-colors border border-black/5 dark:border-white/5", kpi.bg)}>
                                <kpi.icon className={cn("h-5 w-5", kpi.color)} />
                            </div>
                            <div className="flex items-center gap-1 text-xs font-black text-emerald-500 uppercase tracking-tighter">
                                <TrendingUp className="h-3 w-3" /> Vérifié
                            </div>
                        </div>
                        <div className="mt-4 relative z-10">
                            <p className="text-xs font-black text-[var(--muted)] uppercase tracking-[0.15em]">{kpi.name}</p>
                            <p className="text-2xl font-black text-[var(--foreground)] mt-1 tracking-tight">{kpi.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* SonaTrack Risk Center */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 flex items-center gap-5 group">
                    <div className="bg-white dark:bg-slate-900 p-3 rounded-xl shadow-lg text-red-500 ring-4 ring-red-500/5 group-hover:rotate-12 transition-transform">
                        <AlertCircle className="h-7 w-7" />
                    </div>
                    <div>
                        <p className="text-xs font-black text-red-600 dark:text-red-400 uppercase tracking-widest">Déficit d'Efficacité (Risque Élevé)</p>
                        <p className="text-3xl font-black text-red-700 dark:text-red-300 tracking-tight">{stats.highRiskProjects}</p>
                    </div>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6 flex items-center gap-5 group">
                    <div className="bg-white dark:bg-slate-900 p-3 rounded-xl shadow-lg text-blue-500 ring-4 ring-blue-500/5 group-hover:rotate-12 transition-transform">
                        <ShieldCheck className="h-7 w-7" />
                    </div>
                    <div>
                        <p className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Maturation Opérationnelle</p>
                        <p className="text-3xl font-black text-blue-700 dark:text-blue-300 tracking-tight">{stats.projectsNearCompletion}</p>
                    </div>
                </div>

                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 flex items-center gap-5 group">
                    <div className="bg-white dark:bg-slate-900 p-3 rounded-xl shadow-lg text-emerald-500 ring-4 ring-emerald-500/5 group-hover:rotate-12 transition-transform">
                        <TrendingUp className="h-7 w-7" />
                    </div>
                    <div>
                        <p className="text-xs font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Nœuds de Cycle Terminés</p>
                        <p className="text-3xl font-black text-emerald-700 dark:text-emerald-300 tracking-tight">{stats.completedProjects}</p>
                    </div>
                </div>
            </div>

            {/* Main Analytics Section */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <SoftCard
                    title="Vélocité du Portefeuille"
                    description="Consommation des Jalons en Temps Réel"
                    className="lg:col-span-1"
                >
                    <div className="space-y-6 max-h-[440px] overflow-y-auto pr-3 custom-scrollbar">
                        {stats.projects.length === 0 ? (
                            <div className="py-20 text-center opacity-40">
                                <Activity className="h-10 w-10 mx-auto mb-3" />
                                <p className="text-xs font-black uppercase tracking-widest">Réseau Stationnaire</p>
                            </div>
                        ) : (
                            stats.projects.map((project: any) => (
                                <div key={project.id} className="group">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-black text-[var(--foreground)] group-hover:text-blue-500 transition-colors uppercase tracking-tight truncate max-w-[70%]">{project.title}</span>
                                        <span className="text-xs font-black text-[var(--muted)]">{Math.round(project.progress)}%</span>
                                    </div>
                                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 p-0.5 border border-black/5 dark:border-white/5">
                                        <div
                                            className={cn(
                                                "h-full rounded-full transition-all duration-1000",
                                                project.progress > 85 ? "bg-red-500" : "bg-blue-600"
                                            )}
                                            style={{ width: `${Math.min(100, project.progress)}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </SoftCard>

                <SoftCard
                    title="Certification des Revenus"
                    description="Tendances de Facturation d'Entreprise"
                    className="lg:col-span-2"
                >
                    <div className="h-[440px]">
                        {/* BillingChart needs to handle current theme for its grid/text */}
                        <BillingChart data={stats.billingChartData} />
                    </div>
                </SoftCard>
            </div>

            {/* Workforce Analytics */}
            <SoftCard
                title="Analyses de la Main-d'Œuvre"
                description="Déploiement réseau et présence (30 derniers jours)"
            >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                            <Users className="h-5 w-5 text-blue-500" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">
                                Main-d'Œuvre Enregistrée
                            </p>
                            <p className="text-2xl font-black text-[var(--foreground)] tracking-tight">
                                {stats.workforce?.totalWorkers ?? 0}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                            <Briefcase className="h-5 w-5 text-emerald-500" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">
                                Affectations Actives
                            </p>
                            <p className="text-2xl font-black text-[var(--foreground)] tracking-tight">
                                {stats.workforce?.activeAssignments ?? 0}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                            <Clock className="h-5 w-5 text-emerald-500" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">
                                Taux de Présence
                            </p>
                            <p className="text-2xl font-black text-[var(--foreground)] tracking-tight">
                                {stats.workforce?.attendanceRate != null
                                    ? `${Math.round(stats.workforce.attendanceRate)}%`
                                    : "—"}
                            </p>
                        </div>
                    </div>
                </div>
            </SoftCard>
        </div>
    );
}
