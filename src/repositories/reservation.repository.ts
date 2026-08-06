import { db } from "../lib/prisma.ts";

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
