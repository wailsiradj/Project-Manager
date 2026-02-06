// Database Reset Script for SonaTrack (Node.js version)
// Run with: node scripts/reset-db.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function resetDatabase() {
    console.log('🗑️  Resetting SonaTrack Database...');
    
    try {
        // Delete all data in correct order (respecting foreign keys)
        await prisma.payment.deleteMany();
        await prisma.task.deleteMany();
        await prisma.receipt.deleteMany();
        await prisma.attendance.deleteMany();
        await prisma.workerAssignment.deleteMany();
        await prisma.worker.deleteMany();
        await prisma.contract.deleteMany();
        await prisma.materialDelivery.deleteMany();
        await prisma.project.deleteMany();
        await prisma.user.deleteMany();
        
        console.log('✅ Database reset successful. All data cleared.');
    } catch (error) {
        console.error('❌ Error resetting database:', error);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
}

resetDatabase();
