import { User } from "../generated/prisma/client.ts";
import {
	create,
	findAll,
	findByEmail,
	update,
} from "../repositories/user.repository.ts";
import type {
	RegisterInput,
	UpdateUserInput,
} from "../schemas/user.schemas.ts";

import bcrypt from "bcrypt";

const saltRounds = 10;

export async function registerUser(
	data: RegisterInput,
): Promise<Omit<User, "password">> {
	const checkEmail = await findByEmail(data.email);
	if (checkEmail) throw new Error("Email existente!");

	const hashedPass = await bcrypt.hash(data.password, saltRounds);

	const newUser = {
		name: data.name,
		email: data.email,
		password: hashedPass,
	};

	const createdUser = await create(newUser);

	const { password, ...userData } = createdUser;
	return userData;
}

export async function getUsers(): Promise<Omit<User, "password">[]> {
	const users = await findAll();

	return users;
}

export async function updateUser(
	data: UpdateUserInput,
	id: number,
): Promise<Omit<User, "password">> {
	if (data.email) {
		const checkEmail = await findByEmail(data.email);
		if (checkEmail)
			throw new Error("Falha ao atualizar e-mail! E-mail já existente");
	}

	if (data.password) {
		const hashedPass = await bcrypt.hash(data.password, saltRounds);

		data.password = hashedPass;
	}

	const updatedUser = await update(data, id);

	const { password, ...userData } = updatedUser;
	return userData;
}
