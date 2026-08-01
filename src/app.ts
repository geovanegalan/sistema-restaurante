import Fastify from "fastify";
import {
	serializerCompiler,
	validatorCompiler,
	ZodTypeProvider,
} from "fastify-type-provider-zod";
import { userRoutes } from "./routes/user.routes.ts";

export function buildApp() {
	const app = Fastify({
		logger: true,
	}).withTypeProvider<ZodTypeProvider>();

	app.setValidatorCompiler(validatorCompiler);
	app.setSerializerCompiler(serializerCompiler);

	app.get("/health", async () => {
		return { status: "ok" };
	});

	app.register(userRoutes);

	return app;
}
