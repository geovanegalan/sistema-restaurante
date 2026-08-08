import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import {
	authenticate,
	authorizeAdmin,
} from "../middlewares/auth.middlewares.ts";
import {
	reservationBodySchema,
	reservationForInput,
	resUpdateSchema,
} from "../schemas/reservation.schemas.ts";
import {
	cancelResController,
	completeResController,
	createResController,
	getResController,
	updateResController,
} from "../controllers/reservation.controllers.ts";
import { paramsSchema } from "../schemas/params.schema.ts";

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
		async (request, reply) => {
			return getResController(request, reply);
		},
	);

	app.patch(
		"/reservations/cancel/:id",
		{
			schema: {
				params: paramsSchema,
			},
			preHandler: [authenticate],
		},
		async (request, reply) => {
			const { id } = request.params;

			return cancelResController(request, reply, id);
		},
	);

	app.patch(
		"/reservations/complete/:id",
		{
			schema: {
				params: paramsSchema,
			},
			preHandler: [authenticate, authorizeAdmin],
		},
		async (request, reply) => {
			const { id } = request.params;

			return completeResController(request, reply, id);
		},
	);

	app.patch(
		"/reservations/update/:id",
		{
			schema: {
				params: paramsSchema,
				body: resUpdateSchema,
			},
			preHandler: [authenticate],
		},
		async (request, reply) => {
			const { id } = request.params;

			return updateResController(request, reply, id);
		},
	);
};
