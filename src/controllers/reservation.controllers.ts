import { FastifyReply, FastifyRequest } from "fastify";
import { ReservationInputController } from "../schemas/reservation.schemas.ts";
import { createReservationService } from "../services/reservation.service.ts";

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
