import { db } from "../lib/prisma.ts";

type CreateTableInput = {
	name: number;
	capacity: number;
};

export async function findAllTables() {
	return db.table.findMany();
}

export async function findByTableName(name: number) {
	return db.table.findUnique({
		where: { name },
	});
}

export async function createTable(data: CreateTableInput) {
	return db.table.create({
		data,
	});
}
