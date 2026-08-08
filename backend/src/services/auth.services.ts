import { User } from "../generated/prisma/client.ts";
import { findByEmail } from "../repositories/user.repository.ts";
import bcrypt from "bcrypt";

export async function authenticateUser(
	emailInput: string,
	passwordInput: string,
): Promise<Omit<User, "password">> {
	const userData = await findByEmail(emailInput);
	if (!userData) throw new Error("Credenciais inválidas!");

	const isValid = await bcrypt.compare(passwordInput, userData.password);
	if (!isValid) throw new Error("Credenciais inválidas");

	const { password, ...clearData } = userData;
	return clearData;
}
