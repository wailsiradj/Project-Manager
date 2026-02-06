import { cn } from "@/lib/utils";

interface SoftCardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    description?: string;
    actions?: React.ReactNode;
}

export default function SoftCard({ children, className, title, description, actions }: SoftCardProps) {
    return (
        <div className={cn("soft-card p-6 bg-[var(--card)]", className)}>
            {(title || description || actions) && (
                <div className="flex items-center justify-between mb-6">
                    <div className="space-y-1">
                        {title && <h3 className="text-lg font-black text-[var(--foreground)] tracking-tight">{title}</h3>}
                        {description && <p className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-widest">{description}</p>}
                    </div>
                    {actions && <div>{actions}</div>}
                </div>
            )}
            {children}
        </div>
    );
}
