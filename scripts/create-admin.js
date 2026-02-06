// Create Admin User Script
// Run with: node scripts/create-admin.js

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const readline = require('readline');

const prisma = new PrismaClient();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function createAdmin() {
    console.log('🔐 Creating Admin User...\n');
    
    rl.question('Username (default: admin): ', async (username) => {
        username = username || 'admin';
        
        rl.question('Password (default: admin123): ', async (password) => {
            password = password || 'admin123';
            
            try {
                const hashedPassword = await bcrypt.hash(password, 10);
                
                const user = await prisma.user.upsert({
                    where: { username },
                    update: {
                        password: hashedPassword,
                        role: 'ADMIN'
                    },
                    create: {
                        username,
                        password: hashedPassword,
                        role: 'ADMIN'
                    }
                });
                
                console.log(`\n✅ Admin user created/updated successfully!`);
                console.log(`   Username: ${user.username}`);
                console.log(`   Role: ${user.role}\n`);
            } catch (error) {
                console.error('❌ Error creating admin user:', error);
            } finally {
                await prisma.$disconnect();
                rl.close();
            }
        });
    });
}

createAdmin();
