const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('🚀 Starting SonaTrack Deep Seeding...');

    // 1. Reset Database State
    await prisma.payment.deleteMany();
    await prisma.task.deleteMany();
    await prisma.receipt.deleteMany();
    await prisma.attendance.deleteMany(); // Delete attendance before assignments
    await prisma.workerAssignment.deleteMany(); // Delete assignments before contracts and workers
    await prisma.worker.deleteMany(); // Delete workers after assignments
    await prisma.contract.deleteMany();
    await prisma.materialDelivery.deleteMany();
    await prisma.project.deleteMany();
    await prisma.user.deleteMany();

    // 2. Security & User Management
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await prisma.user.create({
        data: {
            username: 'admin',
            password: hashedPassword,
            role: 'ADMIN',
        },
    });

    await prisma.user.create({
        data: {
            username: 'auditor',
            password: hashedPassword,
            role: 'VIEWER',
        },
    });

    console.log('✅ Security Node: Admin & Auditor initialized.');

    // 3. Project 1: DRAFT (Pipeline Extension)
    await prisma.project.create({
        data: {
            title: 'Hassi Messaoud Southern Network',
            object: 'Expansion of high-pressure pipeline network to southern satellite fields.',
            duration: 36,
            planned_start_date: new Date('2026-05-01'),
            site_location: 'HMD-SOUTH',
            status: 'DRAFT',
            total_estimated_price: 45000000.00,
        },
    });

    // 4. Project 2: ACTIVE RECENT (Solar Energy Project)
    const solarProject = await prisma.project.create({
        data: {
            title: 'Adrar PV Solar Park Phase II',
            object: 'Installation of 50MW photovoltaic capacity and grid synchronization.',
            duration: 18,
            planned_start_date: new Date('2025-01-01'),
            official_start_date: new Date('2025-01-15'),
            site_location: 'Adrar',
            status: 'ACTIVE',
            total_estimated_price: 85000000.00,
        },
    });

    await prisma.contract.create({
        data: {
            contract_id: 'SON-SOL-2025-001',
            project_id: solarProject.id,
            supplier: 'DesertEnergy Systems',
            total_price: 82500000.00,
            duration: 18,
            submission_date: new Date('2024-11-20'),
            signed_date: new Date('2025-01-15'),
            status: 'SIGNED',
        },
    });

    // 5. Project 3: ACTIVE MID-WAY (Refinery Maintenance)
    const refineryProject = await prisma.project.create({
        data: {
            title: 'Skikda RA1K Refinery Upgrade',
            object: 'Digital control system overhaul and safety interlocking upgrades.',
            duration: 12,
            planned_start_date: new Date('2024-06-01'),
            official_start_date: new Date('2024-07-10'),
            site_location: 'Skikda Port',
            status: 'ACTIVE',
            total_estimated_price: 24000000.00,
        },
    });

    await prisma.contract.create({
        data: {
            contract_id: 'SON-REF-SKI-24',
            project_id: refineryProject.id,
            supplier: 'IndusControl Global',
            total_price: 23500000.00,
            duration: 12,
            submission_date: new Date('2024-05-01'),
            signed_date: new Date('2024-07-10'),
            status: 'SIGNED',
        },
    });

    // Receipts for Refinery (Progressive Billing)
    const r1 = await prisma.receipt.create({
        data: {
            receipt_id: 'SKI-PV-01',
            project_id: refineryProject.id,
            month: 8, year: 2024,
            date: new Date('2024-08-31'),
            global_price: 5000000.00,
            is_validated: true,
            tasks: {
                create: [
                    { task_name: 'Hardware Mapping', task_price: 2000000.00, progression_percentage: 100 },
                    { task_name: 'Civil Foundations', task_price: 3000000.00, progression_percentage: 100 },
                ]
            }
        }
    });

    await prisma.payment.create({
        data: {
            receipt_id: r1.id,
            amount: 5000000.00,
            payment_date: new Date('2024-09-15'),
            method: 'Bank Transfer',
            reference: 'TRS-SKI-001'
        }
    });

    const r2 = await prisma.receipt.create({
        data: {
            receipt_id: 'SKI-PV-02',
            project_id: refineryProject.id,
            month: 10, year: 2024,
            date: new Date('2024-10-31'),
            global_price: 4500000.00,
            is_validated: true,
            tasks: {
                create: [
                    { task_name: 'Wiring Interface', task_price: 4500000.00, progression_percentage: 100 },
                ]
            }
        }
    });

    // 6. Project 4: ACTIVE NEAR COMPLETION (Arzew Logistics)
    const arzewProject = await prisma.project.create({
        data: {
            title: 'Arzew Jetty Pump Node',
            object: 'Strategic replacement of cryogenic pump nodes for LNG terminal.',
            duration: 6,
            planned_start_date: new Date('2024-09-01'),
            official_start_date: new Date('2024-09-01'),
            site_location: 'Arzew Port',
            status: 'ACTIVE',
            total_estimated_price: 15000000.00,
        },
    });

    await prisma.contract.create({
        data: {
            contract_id: 'SON-CON-ARZ-99',
            project_id: arzewProject.id,
            supplier: 'CryoPump Alpha',
            total_price: 14800000.00,
            duration: 6,
            submission_date: new Date('2024-08-01'),
            signed_date: new Date('2024-09-01'),
            status: 'SIGNED',
        },
    });

    // Materials for Arzew
    await prisma.materialDelivery.create({
        data: {
            project_id: arzewProject.id,
            reference: 'BL-990-ARZ',
            description: 'Cryogenic Pump Assembly X1',
            quantity: 1,
            unit: 'Units',
            delivery_date: new Date('2024-10-10'),
            status: 'DELIVERED',
        }
    });

    // High billing percentage for Arzew
    await prisma.receipt.create({
        data: {
            receipt_id: 'ARZ-PV-FIN',
            project_id: arzewProject.id,
            month: 1, year: 2025,
            date: new Date('2025-01-30'),
            global_price: 12000000.00,
            is_validated: true,
            tasks: {
                create: [
                    { task_name: 'Installation & Testing', task_price: 12000000.00, progression_percentage: 100 },
                ]
            }
        }
    });

    // 7. Project 5: COMPLETED (LNG Repair)
    const completedProject = await prisma.project.create({
        data: {
            title: 'Bejaia Storage Tank Repair',
            object: 'Structural seismic reinforcement completed for tank T-202.',
            duration: 5,
            planned_start_date: new Date('2023-01-01'),
            official_start_date: new Date('2023-01-15'),
            site_location: 'Bejaia',
            status: 'COMPLETED',
            total_estimated_price: 8000000.00,
        },
    });

    await prisma.contract.create({
        data: {
            contract_id: 'SON-CON-BEJ-23',
            project_id: completedProject.id,
            supplier: 'SafeStructure Inc',
            total_price: 7800000.00,
            duration: 5,
            submission_date: new Date('2022-12-01'),
            signed_date: new Date('2023-01-15'),
            status: 'FINISHED',
        },
    });

    console.log('✅ Deep Seed Successful. SonaTrack Portfolio is fully populated.');
    console.log('📊 Stats: 1 Draft, 3 Active (Recent/Mid/Near), 1 Completed.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
