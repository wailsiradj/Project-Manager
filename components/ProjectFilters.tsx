"use client"

import { Search, Filter, X } from "lucide-react"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

interface ProjectFiltersProps {
    onFilterChange: (filters: any) => void;
    statuses: string[];
    locations: string[];
}

export default function ProjectFilters({ onFilterChange, statuses, locations }: ProjectFiltersProps) {
    const [search, setSearch] = useState("")
    const [status, setStatus] = useState("ALL")
    const [location, setLocation] = useState("ALL")

    useEffect(() => {
        onFilterChange({ search, status, location })
    }, [search, status, location, onFilterChange])

    return (
        <div className="flex flex-wrap items-center gap-4 p-6 border-b border-black/5 dark:border-white/5">
            <div className="relative flex-1 min-w-[300px] group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted)] group-focus-within:text-blue-500 transition-colors" />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Rechercher des projets, sites ou fournisseurs..."
                    className="sona-input pl-12"
                />
                {search && (
                    <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                        <X className="h-4 w-4" />
                    </button>
                )}
            </div>

            <div className="flex items-center gap-2">
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="sona-input !py-3 !w-auto min-w-[140px] appearance-none cursor-pointer"
                >
                    <option value="ALL">Tous les Statuts</option>
                    {statuses.map(s => <option key={s} value={s}>{s === 'DRAFT' ? 'BROUILLON' : s === 'ACTIVE' ? 'ACTIF' : 'TERMINÉ'}</option>)}
                </select>

                <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="sona-input !py-3 !w-auto min-w-[140px] appearance-none cursor-pointer"
                >
                    <option value="ALL">Tous les Sites</option>
                    {locations.map(l => <option key={l} value={l}>{l}</option>)}
                </select>

                <button
                    onClick={() => { setSearch(""); setStatus("ALL"); setLocation("ALL"); }}
                    className="p-3 text-[var(--muted)] hover:text-red-500 transition-colors"
                    title="Effacer tous les filtres"
                >
                    <Filter className="h-5 w-5" />
                </button>
            </div>
        </div>
    )
}
