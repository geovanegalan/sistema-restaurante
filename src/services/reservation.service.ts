import { Reservation, Role, Table } from "../generated/prisma/client.ts";
import {
	cancelReservation,
	createReservation,
	findAllReservations,
	findReservationByID,
	findReservations,
} from "../repositories/reservation.repository.ts";
import { AuthUser } from "../schemas/auth.schemas.ts";
import { ReservationInput } from "../schemas/reservation.schemas.ts";

export async function createReservationService(
	data: ReservationInput,
): Promise<Reservation> {
	const response = await createReservation(data);

	return response;
}

export async function getReservationsService(
	user: AuthUser,
): Promise<Reservation[]> {
	if (user.role === "ADMIN") {
		return await findAllReservations();
	}

	return await findReservations(user.id);
}

export async function cancelResService(
	id: number,
	user: AuthUser,
): Promise<{ reservation: Reservation; table: Table }> {
	if (user.role === "ADMIN") return await cancelReservation(id);

	const reservation = await findReservationByID(id);

	if (!reservation) throw new Error("Reserva não encontrada!");
	if (user.id !== reservation.userId)
		throw new Error("Não é possível cancelar uma reserva que não seja sua!");

	return await cancelReservation(id);
}
