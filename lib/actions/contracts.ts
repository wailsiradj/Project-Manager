'use server';

import prisma from '@/lib/prisma';
import { ContractStatus, ProjectStatus } from '@prisma/client';
import { revalidatePath } from 'next/cache';

export async function createContract(projectId: string, formData: FormData) {
    const contract_id = formData.get('contract_id') as string;
    const supplier = formData.get('supplier') as string;
    const total_price = parseFloat(formData.get('total_price') as string);
    const duration = parseInt(formData.get('duration') as string);
    const submission_date = new Date(formData.get('submission_date') as string);
    const signed_date_str = formData.get('signed_date') as string;

    const signed_date = signed_date_str ? new Date(signed_date_str) : null;
    const status = signed_date ? ContractStatus.SIGNED : ContractStatus.PENDING;

    const contract = await prisma.contract.create({
        data: {
            contract_id,
            project_id: projectId,
            supplier,
            total_price,
            duration,
            submission_date,
            signed_date,
            status,
        },
    });

    if (signed_date) {
        // Activate Project
        await prisma.project.update({
            where: { id: projectId },
            data: {
                status: ProjectStatus.ACTIVE,
                official_start_date: signed_date
            }
        });
    }

    revalidatePath(`/projects/${projectId}`);
    return contract;
}

export async function signContract(contractId: string, signedDate: Date) {
    const contract = await prisma.contract.update({
        where: { id: contractId },
        data: {
            signed_date: signedDate,
            status: ContractStatus.SIGNED
        }
    });

    await prisma.project.update({
        where: { id: contract.project_id },
        data: {

            status: ProjectStatus.ACTIVE,
            official_start_date: signedDate
        }
    });

    revalidatePath(`/projects/${contract.project_id}`);
}
