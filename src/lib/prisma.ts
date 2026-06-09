import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import pg from "pg";

// Resgata a URL do .env
const connectionString = `${process.env.DATABASE_URL}`;

// Instancia o driver (Pool de conexões)
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

// Exporta a instância tipada 
const prisma = new PrismaClient({ adapter });

export { prisma };