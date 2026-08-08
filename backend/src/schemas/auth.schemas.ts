import { z } from "zod";
import { Role } from "../generated/prisma/enums.ts";

export const authBodySchema = z.object({
	email: z.email(),
	password: z.string(),
});

export type authInput = z.infer<typeof authBodySchema>;

export const authUserSchema = z.object({
	id: z.coerce.number(),
	role: z.enum(Role),
});

export type AuthUser = z.infer<typeof authUserSchema>;
