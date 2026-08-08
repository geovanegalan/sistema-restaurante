import Fastify from "fastify";
import {
	serializerCompiler,
	validatorCompiler,
	ZodTypeProvider,
} from "fastify-type-provider-zod";
import { userRoutes } from "./routes/user.routes.ts";
import fastifyJwt from "@fastify/jwt";
import { authRoutes } from "./routes/auth.routes.ts";
import { tableRoutes } from "./routes/table.routes.ts";
import { reservationRoutes } from "./routes/reservation.routes.ts";
import fastifyCors from "@fastify/cors";

export function buildApp() {
	const app = Fastify({
		logger: {
			transport: {
				target: "pino-pretty",
			},
		},
	}).withTypeProvider<ZodTypeProvider>();

	app.setValidatorCompiler(validatorCompiler);
	app.setSerializerCompiler(serializerCompiler);

	app.get("/health", async () => {
		return { status: "ok" };
	});

	app.register(fastifyJwt, {
		secret: process.env.JWT_SECRET!,
	});

	app.register(fastifyCors, {
		origin: "http://localhost:5173",
	});

	app.register(authRoutes);
	app.register(userRoutes);
	app.register(tableRoutes);
	app.register(reservationRoutes);

	return app;
}
