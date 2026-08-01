import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import {
	registerBodySchema,
	updateBodySchema,
} from "../schemas/user.schemas.ts";
import {
	deleteUserController,
	getUsersController,
	registerUserController,
	updateUserController,
} from "../controllers/user.controller.ts";
import {
	authenticate,
	authorizeAdmin,
} from "../middlewares/auth.middlawares.ts";

const paramsSchema = z.object({
	id: z.coerce.number(),
});

export const userRoutes: FastifyPluginAsyncZod = async (app) => {
	app.post(
		"/register",
		{
			schema: {
				body: registerBodySchema,
			},
		},
		async (request, reply) => {
			return registerUserController(request, reply);
		},
	);

	app.get("/users", { preHandler: [authenticate] }, async (_, reply) => {
		return getUsersController(_, reply);
	});

	app.patch(
		"/users/:id",
		{
			schema: {
				params: paramsSchema,
				body: updateBodySchema,
			},
		},
		async (request, reply) => {
			const { id } = request.params;
			return updateUserController(request, reply, id);
		},
	);

	app.delete(
		"/users/:id",
		{
			schema: {
				params: paramsSchema,
			},
			preHandler: [authenticate, authorizeAdmin],
		},

		async (request, reply) => {
			const { id } = request.params;

			return deleteUserController(request, reply, id);
		},
	);
};
