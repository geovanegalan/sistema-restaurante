import { FastifyReply, FastifyRequest } from "fastify";
import {
	getUsers,
	registerUser,
	updateUser,
} from "../services/user.service.ts";
import type {
	RegisterInput,
	UpdateUserInput,
} from "../schemas/user.schemas.ts";

export async function registerUserController(
	request: FastifyRequest<{ Body: RegisterInput }>,
	reply: FastifyReply,
) {
	try {
		const response = await registerUser(request.body);

		return reply.code(201).send(response);
	} catch (error: unknown) {
		if (error instanceof Error) {
			console.error(error.message);
			reply.code(409).send({ message: error.message });
		} else {
			console.error("Aconteceu um erro inesperado:", error);
			reply.code(500).send("Erro inesperado");
		}
	}
}

export async function getUsersController(
	_: FastifyRequest,
	reply: FastifyReply,
) {
	try {
		const response = await getUsers();
		return reply.code(200).send(response);
	} catch (error: unknown) {
		console.error("Aconteceu um erro inesperado:", error);
		reply.code(500).send("Erro inesperado");
	}
}

export async function updateUserController(
	request: FastifyRequest<{ Body: UpdateUserInput }>,
	reply: FastifyReply,
	id: number,
) {
	try {
		const response = await updateUser(request.body, id);

		return reply.code(200).send(response);
	} catch (error: unknown) {
		if (error instanceof Error) {
			console.error(error.message);
			reply.code(409).send({ message: error.message });
		} else {
			console.error("Aconteceu um erro inesperado:", error);
			reply.code(500).send("Erro inesperado");
		}
	}
}
