'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createPayment(receiptId: string, formData: FormData) {
    const reference = formData.get('reference') as string;
    const amount = parseFloat(formData.get('amount') as string);
    const payment_date = new Date(formData.get('payment_date') as string);
    const method = formData.get('method') as string;

    const receipt = await prisma.receipt.findUnique({
        where: { id: receiptId },
        select: { project_id: true }
    });

    if (!receipt) throw new Error("Receipt node not found.");

    await prisma.payment.create({
        data: {
            receipt_id: receiptId,
            reference,
            amount,
            payment_date,
            method,
        },
    });

    revalidatePath(`/projects/${receipt.project_id}`);
    revalidatePath(`/financials`);
}

export async function getRecentPayments() {
    return await prisma.payment.findMany({
        include: {
            receipt: {
                include: {
                    project: true
                }
            }
        },
        orderBy: {
            payment_date: 'desc'
        },
        take: 10
    });
}
