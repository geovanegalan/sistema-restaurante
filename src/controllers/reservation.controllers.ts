import { FastifyReply, FastifyRequest } from "fastify";
import {
	ReservationInputController,
	resUpdateInput,
} from "../schemas/reservation.schemas.ts";
import {
	cancelResService,
	completeResService,
	createReservationService,
	getReservationsService,
	updateResService,
} from "../services/reservation.service.ts";

export async function createResController(
	request: FastifyRequest<{
		Body: ReservationInputController;
	}>,
	reply: FastifyReply,
) {
	try {
		const data = {
			...request.body,
			userId: request.user.id,
		};

		const response = await createReservationService(data);

		return reply.code(201).send(response);
	} catch (error) {
		if (error instanceof Error) {
			console.error(error.message);
			reply.code(401).send({ message: error.message });
			return;
		}

		console.error("Aconteceu um erro inesperado!");
		reply.code(500).send("Erro inesperado!");
	}
}

export async function getResController(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	try {
		const authUser = request.user;

		const response = await getReservationsService(authUser);

		reply.code(200).send(response);
	} catch (error: unknown) {
		console.error("Aconteceu um erro inesperado!");
		reply.code(500).send("Erro inesperado");
	}
}

export async function cancelResController(
	request: FastifyRequest,
	reply: FastifyReply,
	id: number,
) {
	try {
		const authUser = request.user;

		const response = await cancelResService(id, authUser);

		return reply.code(200).send(response);
	} catch (error: unknown) {
		if (error instanceof Error) {
			console.error(error.message);
			reply.code(401).send({ message: error.message });
			return;
		}

		console.error("Aconteceu um erro inesperado!");
		reply.code(500).send("Erro inesperado");
	}
}

export async function completeResController(
	request: FastifyRequest,
	reply: FastifyReply,
	id: number,
) {
	try {
		const authUser = request.user;
		const response = await completeResService(id, authUser);

		return reply.code(200).send(response);
	} catch (error: unknown) {
		if (error instanceof Error) {
			console.error(error.message);
			reply.code(401).send({ message: error.message });
			return;
		}

		console.error("Aconteceu um erro inesperado!");
		reply.code(500).send("Erro inesperado");
	}
}

export async function updateResController(
	request: FastifyRequest<{
		Body: resUpdateInput;
	}>,
	reply: FastifyReply,
	id: number,
) {
	try {
		const data = request.body;
		const authUser = request.user;

		const response = await updateResService(id, data, authUser);

		return reply.code(200).send(response);
	} catch (error) {
		if (error instanceof Error) {
			console.error(error.message);
			reply.code(401).send({ message: error.message });
			return;
		}

		console.error("Aconteceu um erro inesperado!");
		reply.code(500).send("Erro inesperado!");
	}
}
