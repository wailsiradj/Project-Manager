"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { cn } from "@/lib/utils";

export default function MobileNav() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="lg:hidden">
            <button
                onClick={() => setIsOpen(true)}
                className="p-2 -ml-2 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
                <Menu className="h-6 w-6" />
            </button>

            {/* Overlay */}
            <div
                className={cn(
                    "fixed inset-0 bg-black/50 z-40 transition-opacity duration-300",
                    isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}
                onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <div
                className={cn(
                    "fixed inset-y-0 left-0 w-72 bg-[var(--background)] z-50 transform transition-transform duration-300 ease-in-out shadow-2xl",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="absolute top-4 right-4 z-50">
                    <button
                        onClick={() => setIsOpen(false)}
                        className="p-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-red-500"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>
                <div className="h-full pt-12">
                    <Sidebar title="SonaTrack" />
                </div>
            </div>
        </div>
    );
}
