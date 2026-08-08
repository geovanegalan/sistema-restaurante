import { FastifyReply, FastifyRequest } from "fastify";
import {
	createTableService,
	deleteTableService,
	getTables,
	updateTableService,
} from "../services/table.service.ts";
import { TableInput, UpdateTableInput } from "../schemas/table.schemas.ts";

export async function getTablesController(
	_: FastifyRequest,
	reply: FastifyReply,
) {
	try {
		const response = await getTables();
		return reply.code(200).send(response);
	} catch (error: unknown) {
		console.error("Aconteceu um erro inesperado");
		reply.code(500).send("Erro inesperado");
	}
}

export async function createTableController(
	request: FastifyRequest<{
		Body: TableInput;
	}>,
	reply: FastifyReply,
) {
	try {
		const response = await createTableService(request.body);

		return reply.code(201).send(response);
	} catch (error: unknown) {
		if (error instanceof Error) {
			reply.code(409).send({ message: error.message });
			console.error(error.message);
		}

		console.error("Aconteceu um erro inesperado!");
		reply.code(500).send("Erro inesperado");
	}
}

export async function updateTableController(
	request: FastifyRequest<{
		Body: UpdateTableInput;
	}>,
	reply: FastifyReply,
	id: number,
) {
	try {
		const response = await updateTableService(id, request.body);

		return reply.code(200).send(response);
	} catch (error: unknown) {
		if (error instanceof Error) {
			reply.code(409).send({ message: error.message });
			console.error(error.message);
		}

		console.error("Aconteceu um erro inesperado!");
		reply.code(500).send("Erro inesperado");
	}
}

export async function deleteTableController(
	_: FastifyRequest,
	reply: FastifyReply,
	id: number,
) {
	try {
		await deleteTableService(id);
		return reply.code(204).send();
	} catch (error: unknown) {
		if (error instanceof Error) {
			console.error(error.message);
			return reply.code(409).send({ message: error.message });
		}

		console.error("Aconteceu um erro inesperado!");
		reply.code(500).send("Erro inesperado");
	}
}
