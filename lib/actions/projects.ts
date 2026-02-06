'use server';

import prisma from '@/lib/prisma';
import { ProjectStatus } from '@prisma/client';
import { revalidatePath } from 'next/cache';

export async function createProject(formData: FormData) {
    const title = formData.get('title') as string;
    const object = formData.get('object') as string;
    const site_location = formData.get('site_location') as string;
    const duration = parseInt(formData.get('duration') as string) || 0;
    const planned_start_date_str = formData.get('planned_start_date') as string;
    const planned_start_date = planned_start_date_str ? new Date(planned_start_date_str) : null;
    const total_estimated_price_str = formData.get('total_estimated_price') as string;
    const total_estimated_price = parseFloat(total_estimated_price_str);

    await prisma.project.create({
        data: {
            title,
            object,
            site_location,
            duration,
            planned_start_date,
            total_estimated_price,
            status: ProjectStatus.DRAFT,
        },
    });

    revalidatePath('/projects');
}

export async function getProjects() {
    return await prisma.project.findMany({
        include: {
            contract: true,
            receipts: {
                include: {
                    payments: true,
                }
            },
        },
        orderBy: {
            createdAt: 'desc',
        },
    });
}

export async function getProject(id: string) {
    return await prisma.project.findUnique({
        where: { id },
        include: {
            contract: true,
            receipts: {
                include: {
                    tasks: true,
                    payments: true,
                },
            },
            deliveries: true,
        },
    });
}

export async function updateProject(id: string, formData: FormData) {
    const title = formData.get('title') as string;
    const object = formData.get('object') as string;
    const site_location = formData.get('site_location') as string;
    const duration = parseInt(formData.get('duration') as string) || 0;
    const planned_start_date_str = formData.get('planned_start_date') as string;
    const planned_start_date = planned_start_date_str ? new Date(planned_start_date_str) : null;
    const total_estimated_price = parseFloat(formData.get('total_estimated_price') as string);

    await prisma.project.update({
        where: { id },
        data: {
            title,
            object,
            site_location,
            duration,
            planned_start_date,
            total_estimated_price,
        },
    });

    revalidatePath(`/projects/${id}`);
    revalidatePath('/projects');
}
