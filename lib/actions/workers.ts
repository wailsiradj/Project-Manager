'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createWorker(projectId: string, contractId: string, formData: FormData) {
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const position = formData.get('position') as string;
    const phone = formData.get('phone') as string;
    const email = formData.get('email') as string;
    const dailyRate = parseFloat(formData.get('dailyRate') as string);
    const shiftPattern = formData.get('shiftPattern') as string || '4x4';
    const startDate = new Date(formData.get('startDate') as string);

    // 1. Create Worker
    const worker = await prisma.worker.create({
        data: {
            firstName,
            lastName,
            position,
            phone: phone || null,
            email: email || null,
            dailyRate,
        },
    });

    // 2. Assign to Contract
    await prisma.workerAssignment.create({
        data: {
            workerId: worker.id,
            contractId,
            startDate,
            shiftPattern,
            status: 'ACTIVE',
        },
    });

    revalidatePath(`/projects/${projectId}/workers`);
}

export async function getProjectWorkers(projectId: string) {
    // Find contract for project first
    const project = await prisma.project.findUnique({
        where: { id: projectId },
        include: { contract: true },
    });

    if (!project?.contract) return [];

    return await prisma.workerAssignment.findMany({
        where: { contractId: project.contract.id },
        include: { 
            worker: true, 
            attendances: true,
            salary: true
        },
    });
}

export async function getWorker(workerId: string) {
    return await prisma.workerAssignment.findFirst({
        where: { workerId },
        include: {
            worker: true,
            attendances: {
                orderBy: { date: 'desc' }
            },
            salary: true
        }
    });
}

export async function logAttendance(assignmentId: string, formData: FormData) {
    const date = new Date(formData.get('date') as string);
    const status = formData.get('status') as string;

    await prisma.attendance.upsert({
        where: {
            assignmentId_date: {
                assignmentId,
                date,
            }
        },
        update: { status },
        create: {
            assignmentId,
            date,
            status,
        }
    });

    revalidatePath('/projects');
}

export async function calculateSalary(assignmentId: string) {
    const assignment = await prisma.workerAssignment.findUnique({
        where: { id: assignmentId },
        include: {
            worker: true,
            attendances: {
                where: { status: 'PRESENT' }
            }
        }
    });

    if (!assignment) {
        throw new Error('Assignment not found');
    }

    const totalDays = assignment.attendances.length;
    const dailyRate = assignment.worker.dailyRate;
    const totalAmount = totalDays * dailyRate;

    // Upsert salary calculation
    const salary = await prisma.salary.upsert({
        where: { assignmentId },
        update: {
            totalDays,
            dailyRate,
            totalAmount,
            calculatedAt: new Date(),
        },
        create: {
            assignmentId,
            totalDays,
            dailyRate,
            totalAmount,
        }
    });

    return salary;
}

export async function endWorkerAssignment(assignmentId: string, endDate: Date) {
    const assignment = await prisma.workerAssignment.findUnique({
        where: { id: assignmentId },
        include: { worker: true }
    });

    if (!assignment) {
        throw new Error('Assignment not found');
    }

    // Update assignment status
    await prisma.workerAssignment.update({
        where: { id: assignmentId },
        data: {
            endDate,
            status: 'RELEASED',
        }
    });

    // Automatically calculate salary
    const salary = await calculateSalary(assignmentId);

    return { assignment, salary };
}

export async function markSalaryPaid(
    assignmentId: string,
    paymentMethod: string,
    paymentReference: string,
    paymentDate: Date,
    notes?: string
) {
    const salary = await prisma.salary.update({
        where: { assignmentId },
        data: {
            paidAt: paymentDate,
            paymentMethod,
            paymentReference,
            notes: notes || null,
        }
    });

    revalidatePath('/projects');
    return salary;
}

export async function getSalary(assignmentId: string) {
    return await prisma.salary.findUnique({
        where: { assignmentId },
        include: {
            assignment: {
                include: {
                    worker: true,
                    contract: {
                        include: {
                            project: true
                        }
                    }
                }
            }
        }
    });
}

