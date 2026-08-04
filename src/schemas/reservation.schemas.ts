import z from "zod";

export const reservationBodySchema = z.object({
	tableId: z.coerce.number(),
	date: z.coerce.date(),
});

export type ReservationInputController = z.infer<typeof reservationBodySchema>;

export const reservationForInput = z.object({
	userId: z.coerce.number(),
	tableId: z.coerce.number(),
	date: z.coerce.date(),
});

export type ReservationInput = z.infer<typeof reservationForInput>;
