import { PrismaClient } from "../generated/prisma/client.ts";

export const db = new PrismaClient();
