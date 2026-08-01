import { z } from "zod";

export const authBodySchema = z.object({
	email: z.email(),
	password: z.string(),
});

export type authInput = z.infer<typeof authBodySchema>;
