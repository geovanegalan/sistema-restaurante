import { z } from "zod";
import { ReservationStatus } from "../generated/prisma/enums.ts";

export const reservationBodySchema = z.object({
	tableId: z.coerce.number(),
	date: z.coerce.date(),
});

export type ReservationInputController = z.infer<typeof reservationBodySchema>;

export const reservationForInput = reservationBodySchema.extend({
	userId: z.coerce.number(),
});

export type ReservationInput = z.infer<typeof reservationForInput>;

export const resUpdateSchema = z.object({
	tableId: z.coerce.number().optional(),
	date: z.coerce.date().optional(),
});

export type resUpdateInput = z.infer<typeof resUpdateSchema>;
