'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function extendRotation(assignmentId: string, projectId: string, startDate: Date, endDate: Date, extendedPattern: string) {
    await prisma.workerAssignment.update({
        where: { id: assignmentId },
        data: {
            currentRotationStart: startDate,
            currentRotationEnd: endDate,
            extendedPattern,
        }
    });

    revalidatePath(`/projects/${projectId}/workers`);
}

export async function getProjectCalendar(projectId: string, month: number, year: number) {
    const contract = await prisma.contract.findFirst({
        where: { project_id: projectId },
        include: {
            workerAssignments: {
                where: { status: 'ACTIVE' },
                include: {
                    worker: true,
                    attendances: {
                        where: {
                            date: {
                                gte: new Date(year, month - 1, 1),
                                lt: new Date(year, month, 1)
                            }
                        }
                    }
                }
            }
        }
    });

    if (!contract) return [];

    const daysInMonth = new Date(year, month, 0).getDate();

    return contract.workerAssignments.map((assignment: any) => {
        const dailyAttendance = Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const dateStr = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
            const attendance = assignment.attendances.find((a: any) =>
                new Date(a.date).toISOString().split('T')[0] === dateStr
            );
            return {
                date: dateStr,
                status: attendance?.status || null
            };
        });

        return {
            workerId: assignment.worker.id,
            workerName: `${assignment.worker.firstName} ${assignment.worker.lastName}`,
            position: assignment.worker.position,
            dailyAttendance
        };
    });
}
