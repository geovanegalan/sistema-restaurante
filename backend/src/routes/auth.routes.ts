import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { authenticateUserController } from "../controllers/auth.controllers.ts";
import { authBodySchema } from "../schemas/auth.schemas.ts";

export const authRoutes: FastifyPluginAsyncZod = async (app) => {
	app.post(
		"/login",
		{
			schema: {
				body: authBodySchema,
			},
		},
		async (request, reply) => {
			return authenticateUserController(request, reply);
		},
	);
};
