import { PrismaClient } from "../generated/prisma/index.js";

const prisma: PrismaClient = new PrismaClient();

export { prisma };