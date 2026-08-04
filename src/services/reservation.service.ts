import { Reservation } from "../generated/prisma/client.ts";
import { createReservation } from "../repositories/reservation.repository.ts";
import { ReservationInput } from "../schemas/reservation.schemas.ts";

export async function createReservationService(
	data: ReservationInput,
): Promise<Reservation> {
	const response = await createReservation(data);

	return response;
}
