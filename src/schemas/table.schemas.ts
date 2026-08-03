import { z } from "zod";
export const tableBodySchema = z.object({
	name: z.coerce.number(),
	capacity: z.coerce.number(),
});

export type tableInput = z.infer<typeof tableBodySchema>;
