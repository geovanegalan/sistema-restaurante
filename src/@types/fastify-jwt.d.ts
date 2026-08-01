// fastify-jwt.d.ts
import "@fastify/jwt";
import { Role } from "../generated/prisma/enums.ts";

declare module "@fastify/jwt" {
	interface FastifyJWT {
		payload: { id: number; role: Role }; // payload type is used for signing and verifying
		user: {
			id: number;
			role: string;
		}; // user type is return type of `request.user` object
	}
}
