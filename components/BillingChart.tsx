"use client"

import { useEffect, useState } from "react"
import {
    Bar,
    BarChart,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid
} from "recharts"

interface BillingChartProps {
    data: { name: string; value: number }[]
}

export default function BillingChart({ data }: BillingChartProps) {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        // Detect theme on mount and listen for changes
        const checkTheme = () => {
            setIsDark(document.documentElement.classList.contains('dark'));
        };

        checkTheme();

        const observer = new MutationObserver(checkTheme);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class']
        });

        return () => observer.disconnect();
    }, []);

    if (data.length === 0) {
        return (
            <div className="h-full flex items-center justify-center text-[var(--muted)] italic text-sm">
                No billing data available yet
            </div>
        )
    }

    const gridColor = isDark ? '#334155' : '#e2e8f0';
    const textColor = isDark ? '#94a3b8' : '#64748b';
    const barColor = isDark ? '#3b82f6' : '#2563eb';
    const tooltipBg = isDark ? '#1e293b' : '#ffffff';
    const cursorColor = isDark ? '#334155' : '#f1f5f9';

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: textColor }}
                />
                <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: textColor }}
                    tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip
                    cursor={{ fill: cursorColor }}
                    contentStyle={{
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                        backgroundColor: tooltipBg,
                        color: textColor
                    }}
                />
                <Bar
                    dataKey="value"
                    fill={barColor}
                    radius={[8, 8, 0, 0]}
                    barSize={40}
                />
            </BarChart>
        </ResponsiveContainer>
    )
}
