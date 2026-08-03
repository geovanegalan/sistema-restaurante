import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import {
	authenticate,
	authorizeAdmin,
} from "../middlewares/auth.middlewares.ts";
import {
	createTableController,
	deleteTableController,
	getTablesController,
	updateTableController,
} from "../controllers/table.controller.ts";
import { tableBodySchema, updateBodySchema } from "../schemas/table.schemas.ts";
import { paramsSchema } from "../schemas/params.schema.ts";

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

	app.patch(
		"/tables/:id",
		{
			schema: { params: paramsSchema, body: updateBodySchema },
			preHandler: [authenticate, authorizeAdmin],
		},
		async (request, reply) => {
			const { id } = request.params;

			return updateTableController(request, reply, id);
		},
	);

	app.delete(
		"/tables/:id",
		{
			schema: { params: paramsSchema },
			preHandler: [authenticate, authorizeAdmin],
		},
		async (request, reply) => {
			const { id } = request.params;
			return deleteTableController(request, reply, id);
		},
	);
};
