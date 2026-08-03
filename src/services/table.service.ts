import { Prisma } from "../generated/prisma/client.ts";
import {
	createTable,
	deleteTable,
	findAllTables,
	findByTableName,
	updateTable,
} from "../repositories/table.repository.ts";
import { Table } from "../generated/prisma/client.ts";
import { TableInput, UpdateTableInput } from "../schemas/table.schemas.ts";
import { error } from "node:console";

export async function getTables(): Promise<Table[]> {
	const tables = await findAllTables();
	return tables;
}

export async function createTableService(data: TableInput): Promise<Table> {
	const checkTableExists = await findByTableName(data.name);

	if (checkTableExists)
		throw new Error("Mesa já existente! Cadastre outro nome");

	const response = await createTable(data);

	return response;
}

export async function updateTableService(
	id: number,
	data: UpdateTableInput,
): Promise<Table> {
	if (data.name !== undefined) {
		const checkTableExists = await findByTableName(data.name);
		const checkTableId = checkTableExists?.id;

		if (checkTableExists && checkTableId !== id)
			throw new Error("Nome da mesa já existente! Escolha outro nome");
	}

	const response = await updateTable(id, data);

	return response;
}

export async function deleteTableService(id: number): Promise<void> {
	try {
		await deleteTable(id);
	} catch (error) {
		if (error instanceof Prisma.PrismaClientKnownRequestError) {
			if (error.code === "P2025") throw new Error("Mesa não encontrado");
		}
	}

	//TRATAR ERRO
}
