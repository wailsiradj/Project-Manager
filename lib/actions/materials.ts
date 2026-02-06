'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createMaterialDelivery(projectId: string, formData: FormData) {
    const description = formData.get('description') as string;
    const reference = formData.get('reference') as string;
    const quantity = parseFloat(formData.get('quantity') as string);
    const unit = formData.get('unit') as string;
    const delivery_date = new Date(formData.get('delivery_date') as string);

    await prisma.materialDelivery.create({
        data: {
            project_id: projectId,
            description,
            reference,
            quantity,
            unit,
            delivery_date,
            status: 'DELIVERED', // Initial status
        },
    });

    revalidatePath(`/projects/${projectId}`);
    revalidatePath(`/materials`);
}

export async function getMaterialsStats() {
    const deliveries = await prisma.materialDelivery.findMany();
    return {
        total: deliveries.length,
        pending: deliveries.filter(d => d.status === 'PENDING').length,
    };
}
