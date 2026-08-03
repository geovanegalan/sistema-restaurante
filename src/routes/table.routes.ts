import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import {
	authenticate,
	authorizeAdmin,
} from "../middlewares/auth.middlewares.ts";
import {
	createTableController,
	getTablesController,
} from "../controllers/table.controller.ts";
import { tableBodySchema } from "../schemas/table.schemas.ts";

export const tableRoutes: FastifyPluginAsyncZod = async (app) => {
	app.get("/tables", { preHandler: [authenticate] }, async (_, reply) => {
		return getTablesController(_, reply);
	});

	app.post(
		"/tables/register",
		{
			schema: {
				body: tableBodySchema,
			},
			preHandler: [authenticate, authorizeAdmin],
		},
		async (request, reply) => {
			return createTableController(request, reply);
		},
	);
};
