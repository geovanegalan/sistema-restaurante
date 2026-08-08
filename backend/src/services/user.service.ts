import { User } from "../generated/prisma/client.ts";
import { Prisma } from "../generated/prisma/client.ts";
import {
	create,
	deleteUser,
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

	return createdUser;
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
		const checkEmailId = checkEmail?.id;
		if (checkEmail && checkEmailId !== id)
			throw new Error("Falha ao atualizar e-mail! E-mail já existente");
	}

	if (data.password) {
		const hashedPass = await bcrypt.hash(data.password, saltRounds);

		data.password = hashedPass;
	}

	const updatedUser = await update(data, id);

	return updatedUser;
}

export async function deleteUserService(id: number): Promise<void> {
	try {
		await deleteUser(id);
	} catch (error) {
		if (error instanceof Prisma.PrismaClientKnownRequestError) {
			if (error.code === "P2025") throw new Error("Usuário não encontrado");
		}
	}

	// TRATAR ERRO
}
