import { z } from "zod";

export const registerBodySchema = z.object({
	name: z.string().min(2),
	email: z.string().email(),
	password: z.string().min(6),
});

export type RegisterInput = z.infer<typeof registerBodySchema>;

export const updateBodySchema = z.object({
	name: z.string().min(2).optional(),
	email: z.string().email().optional(),
	password: z.string().min(6).optional(),
});

export type UpdateUserInput = z.infer<typeof updateBodySchema>;
