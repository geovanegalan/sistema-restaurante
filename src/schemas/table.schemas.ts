import { z } from "zod";
import { TableStatus } from "../generated/prisma/enums.ts";
export const tableBodySchema = z.object({
	name: z.coerce.number(),
	capacity: z.coerce.number(),
});

export type TableInput = z.infer<typeof tableBodySchema>;

export const updateBodySchema = z.object({
	name: z.coerce.number().optional(),
	capacity: z.coerce.number().optional(),
	status: z.enum(TableStatus).optional(),
});

export type UpdateTableInput = z.infer<typeof updateBodySchema>;
