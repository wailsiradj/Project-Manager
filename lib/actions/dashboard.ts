'use server';

import prisma from '@/lib/prisma';

export async function getDashboardStats() {
    const projects = await prisma.project.findMany({
        include: {
            contract: true,
            receipts: {
                include: {
                    payments: true
                }
            },
            deliveries: true,
        }
    });

    const totalProjects = projects.length;
    const activeProjects = projects.filter(p => p.status === 'ACTIVE').length;
    const completedProjects = projects.filter(p => p.status === 'COMPLETED').length;
    const totalContractValue = projects.reduce((sum: number, p: any) => sum + (p.contract?.total_price || 0), 0);
    const totalBilledAmount = projects.reduce((sum: number, p: any) =>
        sum + (p.receipts?.reduce((s: number, r: any) => s + r.global_price, 0) || 0), 0
    );

    // Monthly billing evolution
    const allReceipts = await prisma.receipt.findMany({
        orderBy: { date: 'asc' },
        select: { date: true, global_price: true }
    });

    const monthlyBilling = allReceipts.reduce((acc: any, curr: any) => {
        const monthYear = curr.date.toLocaleString('default', { month: 'short', year: '2-digit' });
        acc[monthYear] = (acc[monthYear] || 0) + curr.global_price;
        return acc;
    }, {});

    const billingChartData = Object.entries(monthlyBilling).map(([name, value]) => ({ name, value: value as number }));

    // SonaTrack Efficiency Indicators
    const highRiskProjects = projects.filter(p => {
        if (!p.contract || p.status !== 'ACTIVE' || !p.official_start_date) return false;

        const billed = p.receipts.reduce((s: number, r: any) => s + r.global_price, 0);
        const financialProgress = (billed / p.contract.total_price) * 100;

        const monthsPassed = (new Date().getTime() - p.official_start_date.getTime()) / (1000 * 60 * 60 * 24 * 30.41);
        const timeProgress = (monthsPassed / p.duration) * 100;

        // Risk if time passed > financial progress + 20% tolerance
        return timeProgress > (financialProgress + 20);
    }).length;

    const projectsNearCompletion = projects.filter(p => {
        if (!p.contract || p.status !== 'ACTIVE') return false;
        const billed = p.receipts.reduce((s: number, r: any) => s + r.global_price, 0);
        const percentage = (billed / p.contract.total_price) * 100;
        return percentage > 85 && percentage < 100;
    }).length;

    // Workforce analytics (last 30 days)
    const totalWorkers = await prisma.worker.count();
    const activeAssignments = await prisma.workerAssignment.count({
        where: { status: 'ACTIVE' }
    });

    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - 30);

    const recentAttendance = await prisma.attendance.findMany({
        where: {
            date: {
                gte: fromDate,
            },
        },
    });

    const totalAttendanceRecords = recentAttendance.length;
    const presentRecords = recentAttendance.filter((a) => a.status === 'PRESENT').length;
    const workforceAttendanceRate = totalAttendanceRecords
        ? (presentRecords / totalAttendanceRecords) * 100
        : null;

    return {
        totalProjects,
        activeProjects,
        completedProjects,
        totalContractValue,
        totalBilledAmount,
        billingChartData,
        projectsNearCompletion,
        highRiskProjects,
        workforce: {
            totalWorkers,
            activeAssignments,
            attendanceRate: workforceAttendanceRate,
        },
        projects: projects.map(p => ({
            id: p.id,
            title: p.title,
            status: p.status,
            progress: p.contract ? (p.receipts.reduce((s: number, r: any) => s + r.global_price, 0) / p.contract.total_price * 100) : 0
        }))
    };
}
