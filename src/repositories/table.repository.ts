import { db } from "../lib/prisma.ts";
import { UpdateTableInput } from "../schemas/table.schemas.ts";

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

export async function updateTable(id: number, data: UpdateTableInput) {
	return db.table.update({
		where: { id },
		data,
	});
}

export async function deleteTable(id: number) {
	return db.table.delete({
		where: { id },
	});
}

export async function findTableByID(id: number) {
	return db.table.findUnique({
		where: { id },
	});
}
