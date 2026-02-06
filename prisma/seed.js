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

    await prisma.food.createMany({
        data: [
            {
                nome: 'Hambúrguer Artesanal',
                descricao: 'Pão brioche, carne 180g e queijo cheddar',
                preco: 32.9,
                categoria: 'food',
                available: true,
            },
            {
                nome: 'Pizza Calabresa',
                descricao: 'Molho de tomate, mussarela e calabresa fatiada',
                preco: 48.0,
                categoria: 'food',
                available: true,
            },
            {
                nome: 'Lasanha Bolonhesa',
                descricao: 'Massa fresca com molho bolonhesa e queijo',
                preco: 39.9,
                categoria: 'food',
                available: true,
            },
            {
                nome: 'Coxinha de Frango',
                descricao: 'Massa crocante recheada com frango',
                preco: 8.5,
                categoria: 'food',
                available: true,
            },
            {
                nome: 'Pastel de Carne',
                descricao: 'Pastel frito recheado com carne moída',
                preco: 9.0,
                categoria: 'food',
                available: true,
            },
            {
                nome: 'Prato Feito',
                descricao: 'Arroz, feijão, bife e salada',
                preco: 24.9,
                categoria: 'food',
                available: true,
            },
            {
                nome: 'Espaguete ao Alho e Óleo',
                descricao: 'Massa italiana com alho dourado e azeite',
                preco: 29.9,
                categoria: 'food',
                available: true,
            },
            {
                nome: 'Sushi Combo',
                descricao: '12 peças variadas',
                preco: 52.0,
                categoria: 'food',
                available: true,
            },
            {
                nome: 'Salada Caesar',
                descricao: 'Alface, frango grelhado, croutons e molho caesar',
                preco: 27.5,
                categoria: 'food',
                available: true,
            },
            {
                nome: 'Panqueca de Carne',
                descricao: 'Panqueca recheada com carne ao molho',
                preco: 26.0,
                categoria: 'food',
                available: true,
            },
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
