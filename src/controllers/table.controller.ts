import { FastifyReply, FastifyRequest } from "fastify";
import { createTableService, getTables } from "../services/table.service.ts";
import { tableInput } from "../schemas/table.schemas.ts";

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
		Body: tableInput;
	}>,
	reply: FastifyReply,
) {
	try {
		const response = await createTableService(request.body);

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
