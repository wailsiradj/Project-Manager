'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createReceipt(projectId: string, formData: FormData, tasks: { name: string, price: number, progress: number }[]) {
    const receipt_id = formData.get('receipt_id') as string;
    const month = parseInt(formData.get('month') as string);
    const year = parseInt(formData.get('year') as string);
    const date = new Date(formData.get('date') as string);

    // 1. Get contract and previous receipts for this project
    const project = await prisma.project.findUnique({
        where: { id: projectId },
        include: { contract: true, receipts: true }
    });

    if (!project?.contract || project.contract.status !== 'SIGNED') {
        throw new Error("Financial actions are blocked until a contract is SIGNED.");
    }

    const totalBilledSoFar = project.receipts.reduce((sum, r) => sum + r.global_price, 0);

    // 2. Calculate Receipt Price
    let global_price = 0;
    const allTasksFinished = tasks.length > 0 && tasks.every(t => t.progress === 100);

    if (allTasksFinished) {
        // Rule: If all tasks are 100%, take the entire remaining balance
        global_price = project.contract.total_price - totalBilledSoFar;
    } else {
        global_price = tasks.reduce((sum, t) => sum + (t.price * t.progress / 100), 0);
    }

    // 3. Prevent overbilling
    if (totalBilledSoFar + global_price > project.contract.total_price + 0.01) { // Tolerate small rounding
        throw new Error(`Overbilling detected. Remaining balance is ${project.contract.total_price - totalBilledSoFar}`);
    }

    // 4. No progress recorded rule
    if (global_price <= 0) {
        throw new Error("A receipt is NOT allowed if no progress is recorded.");
    }

    // 5. Create Receipt and Tasks
    const receipt = await prisma.receipt.create({
        data: {
            receipt_id,
            project_id: projectId,
            month,
            year,
            date,
            global_price,
            is_validated: true, // Auto-validate for now, or keep as draft
            tasks: {
                create: tasks.map(t => ({
                    task_name: t.name,
                    task_price: t.price,
                    progression_percentage: t.progress
                }))
            }
        }
    });

    // 6. Check for project completion
    if (allTasksFinished) {
        await prisma.project.update({
            where: { id: projectId },
            data: { status: 'COMPLETED' }
        });
        await prisma.contract.update({
            where: { project_id: projectId },
            data: { status: 'FINISHED' }
        });
    }

    revalidatePath(`/projects/${projectId}`);
    return receipt;
}
