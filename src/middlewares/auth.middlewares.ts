import { FastifyReply, FastifyRequest } from "fastify";

export async function authenticate(request: FastifyRequest, _: FastifyReply) {
	await request.jwtVerify();
}

export async function authorizeAdmin(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const role = request.user.role;

	if (role !== "ADMIN") {
		return reply.code(403).send({ message: "Não autorizado!" });
	}
}
