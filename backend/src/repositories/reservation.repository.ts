import { db } from "../lib/prisma.ts";
import { ReservationStatus } from "../generated/prisma/enums.ts";
import { resUpdateInput } from "../schemas/reservation.schemas.ts";

type CreatResInput = {
	userId: number;
	tableId: number;
	date: Date;
};

export async function createReservation(data: CreatResInput) {
	const newReservation = await db.$transaction(async (tx) => {
		const checkTable = await tx.table.updateMany({
			where: { id: data.tableId, status: "DISPONIVEL" },
			data: { status: "RESERVADA" },
		});

		if (checkTable.count === 0) {
			throw new Error("Mesa indisponível!");
		}

		return tx.reservation.create({
			data: {
				userId: data.userId,
				tableId: data.tableId,
				status: "ATIVA",
				date: data.date,
			},
		});
	});

	return newReservation;
}

export async function findAllReservations() {
	return db.reservation.findMany();
}

export async function findReservations(id: number) {
	return db.reservation.findMany({
		where: { userId: id },
		orderBy: {
			date: "desc",
		},
	});
}

export async function findReservationByID(id: number) {
	return db.reservation.findUnique({
		where: { id },
	});
}

async function updateReservationStatus(id: number, status: ReservationStatus) {
	return db.$transaction(async (tx) => {
		const result = await tx.reservation.updateMany({
			where: { id, status: "ATIVA" },
			data: { status },
		});

		if (result.count === 0) {
			throw new Error("Reserva não encontrada ou não está ativa");
		}

		const reservation = await tx.reservation.findUnique({
			where: { id },
		});

		if (!reservation) throw new Error("Erro ao localizar reserva");

		const table = await tx.table.update({
			where: { id: reservation.tableId },
			data: {
				status: "DISPONIVEL",
			},
		});

		return { reservation, table };
	});
}

export async function cancelReservation(id: number) {
	return await updateReservationStatus(id, "CANCELADA");
}

export async function completeReservation(id: number) {
	return await updateReservationStatus(id, "CONCLUIDA");
}

export async function updateReservation(id: number, data: resUpdateInput) {
	return db.$transaction(async (tx) => {
		const reservation = await tx.reservation.findUnique({
			where: { id },
		});

		if (!reservation) throw new Error("Reserva não encontrada!");

		if (data.tableId !== undefined && data.tableId !== reservation.tableId) {
			const checkTable = await tx.table.updateMany({
				where: { id: data.tableId, status: "DISPONIVEL" },
				data: { status: "RESERVADA" },
			});

			if (checkTable.count === 0) {
				throw new Error("Mesa indisponível!");
			}

			await tx.table.update({
				where: { id: reservation.tableId },
				data: {
					status: "DISPONIVEL",
				},
			});
		}

		return tx.reservation.update({
			where: { id },
			data,
		});
	});
}
