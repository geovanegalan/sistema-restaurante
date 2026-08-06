import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { authenticate } from "../middlewares/auth.middlewares.ts";
import { reservationBodySchema } from "../schemas/reservation.schemas.ts";
import {
	createResController,
	getResController,
} from "../controllers/reservation.controllers.ts";

export const reservationRoutes: FastifyPluginAsyncZod = async (app) => {
	app.post(
		"/reservations/create",
		{
			schema: {
				body: reservationBodySchema,
			},
			preHandler: [authenticate],
		},
		async (request, reply) => {
			return createResController(request, reply);
		},
	);

	app.get(
		"/reservations",
		{
			preHandler: [authenticate],
		},
		async (_, reply) => {
			return getResController(_, reply);
		},
	);
};
