import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.song.deleteMany();

    await prisma.song.createMany({
        data: [
            { title: 'Casual', artist: 'Chappell Roan', album: 'The Rise and Fall of a Midwest Princess', likes: 3500 },
            { title: 'White Ferrari', artist: 'Frank Ocean', album: 'BLONDE', likes: 1800 },
            { title: 'Coincidence', artist: 'Sabrina Carpenter', album: 'Short n Sweet', likes: 28000 },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
