import { FastifyReply, FastifyRequest } from "fastify";
import { ReservationInputController } from "../schemas/reservation.schemas.ts";
import {
	cancelResService,
	createReservationService,
	getReservationsService,
} from "../services/reservation.service.ts";
import { completeReservation } from "../repositories/reservation.repository.ts";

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
	} catch (error: unknown) {
		console.error("Aconteceu um erro inesperado!");
		reply.code(500).send("Erro inesperado");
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

		return reply.code(201).send(response);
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
	_: FastifyRequest,
	reply: FastifyReply,
	id: number,
) {
	try {
		const response = await completeReservation(id);

		return reply.code(201).send(response);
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
