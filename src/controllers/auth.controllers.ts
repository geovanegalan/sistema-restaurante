import { FastifyReply, FastifyRequest } from "fastify";
import { authenticateUser } from "../services/auth.services.ts";
import { authInput } from "../schemas/auth.schemas.ts";

export async function authenticateUserController(
	request: FastifyRequest<{
		Body: authInput;
	}>,
	reply: FastifyReply,
) {
	try {
		const emailInput = request.body.email;
		const passwordInput = request.body.password;

		const response = await authenticateUser(emailInput, passwordInput);

		const token = request.server.jwt.sign({
			id: response.id,
			role: response.role,
		});

		reply.code(200).send({ token, authUser: response });
	} catch (error) {
		if (error instanceof Error) {
			console.error(error.message);
			reply.code(400).send({ message: error.message });
		} else {
			console.error("Aconteceu um erro inesperado:", error);
			reply.code(500).send("Erro inesperado");
		}
	}
}
