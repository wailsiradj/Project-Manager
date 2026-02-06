"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Flame, Lock, User as UserIcon, ShieldAlert } from "lucide-react"
import { login } from "@/lib/auth-action"
import ThemeToggle from "@/components/ThemeToggle"

export default function LoginPage() {
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")

        const formData = new FormData(e.currentTarget)
        try {
            const result = await login(formData)
            if (result?.error) {
                setError(result.error)
            } else {
                router.push('/dashboard')
                router.refresh()
            }
        } catch (err: any) {
            setError("An unexpected error occurred during node authentication.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--background)] p-4 transition-colors duration-300 overflow-x-hidden">
            <div className="absolute top-8 right-8">
                <ThemeToggle />
            </div>

            <div className="max-w-md w-full space-y-10 soft-card p-10 relative overflow-hidden">
                {/* Background effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="relative z-10">
                    <div className="flex justify-center">
                        <div className="bg-gradient-to-br from-blue-600 to-blue-900 p-4 rounded-3xl shadow-xl shadow-blue-500/30">
                            <Flame className="h-10 w-10 text-white" />
                        </div>
                    </div>
                    <h2 className="mt-8 text-center text-3xl font-black text-[var(--foreground)] tracking-tight uppercase">
                        SonaTrack Portal
                    </h2>
                    <p className="mt-2 text-center text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em]">
                        Energy Project Logistics & Monitoring
                    </p>
                </div>

                <form className="mt-10 space-y-6 relative z-10" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <label htmlFor="username" className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-widest ml-1">Personnel Username</label>
                            <div className="relative group">
                                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    required
                                    className="sona-input pl-12 font-black"
                                    placeholder="Enter identifier"
                                />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <label htmlFor="password" className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-widest ml-1">Security Access Key</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    className="sona-input pl-12 font-black"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className="text-red-500 text-[10px] font-black uppercase text-center bg-red-500/10 py-3 rounded-xl border border-red-500/20 flex items-center justify-center gap-2">
                            <ShieldAlert className="h-3.5 w-3.5" />
                            {error}
                        </div>
                    )}

                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="sona-button-primary w-full py-4 text-lg font-black tracking-tight"
                        >
                            {isLoading ? "Authenticating Node..." : "Initiate Secure Session"}
                        </button>
                    </div>
                </form>

                <div className="mt-8 text-center relative z-10 border-t border-black/5 dark:border-white/5 pt-6">
                    <p className="text-[9px] font-bold text-[var(--muted)] uppercase tracking-widest">
                        Strategic Infrastructure Node <br />
                        <span className="opacity-60">Credentials Required for Access</span>
                    </p>
                    <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl inline-block">
                        <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest">ADMIN: admin / admin123</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
