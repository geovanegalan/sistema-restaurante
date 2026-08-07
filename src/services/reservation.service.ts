import { Reservation, Role, Table } from "../generated/prisma/client.ts";
import {
	cancelReservation,
	completeReservation,
	createReservation,
	findAllReservations,
	findReservationByID,
	findReservations,
	updateReservation,
} from "../repositories/reservation.repository.ts";
import { AuthUser } from "../schemas/auth.schemas.ts";
import {
	ReservationInput,
	resUpdateInput,
} from "../schemas/reservation.schemas.ts";

export async function createReservationService(
	data: ReservationInput,
): Promise<Reservation> {
	const response = await createReservation(data);

	return response;
}

export async function getReservationsService(
	user: AuthUser,
): Promise<Reservation[]> {
	if (user.role === Role.ADMIN) {
		return await findAllReservations();
	}

	return await findReservations(user.id);
}

export async function cancelResService(
	id: number,
	user: AuthUser,
): Promise<{ reservation: Reservation; table: Table }> {
	if (user.role === Role.ADMIN) return await cancelReservation(id);

	const reservation = await findReservationByID(id);

	if (!reservation) throw new Error("Reserva não encontrada!");
	if (user.id !== reservation.userId)
		throw new Error("Não é possível cancelar uma reserva que não seja sua!");

	return await cancelReservation(id);
}

export async function completeResService(
	id: number,
	user: AuthUser,
): Promise<Reservation> {
	if (user.role !== "ADMIN") throw new Error("Não permitido!");

	const completedReservation = await completeReservation(id);

	const { reservation } = completedReservation;
	return reservation;
}

export async function updateResService(
	id: number,
	data: resUpdateInput,
	user: AuthUser,
): Promise<Reservation> {
	const reservation = await findReservationByID(id);

	if (!reservation) throw new Error("Reserva não encontrada!");

	if (reservation.userId !== user.id && user.role !== Role.ADMIN)
		throw new Error("Não autorizado!");

	return await updateReservation(id, data);
}
