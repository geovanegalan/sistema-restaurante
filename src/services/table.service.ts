import {
	createTable,
	findAllTables,
	findByTableName,
} from "../repositories/table.repository.ts";
import { Table } from "../generated/prisma/client.ts";
import { tableInput } from "../schemas/table.schemas.ts";

export async function getTables(): Promise<Table[]> {
	const tables = await findAllTables();
	return tables;
}

export async function createTableService(data: tableInput): Promise<Table> {
	const checkTableExists = await findByTableName(data.name);

	if (checkTableExists)
		throw new Error("Mesa já existente! Cadastre outro nome");

	const response = await createTable(data);

	return response;
}
