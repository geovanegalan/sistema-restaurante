import { db } from "../lib/prisma.ts";
import type { UpdateUserInput } from "../schemas/user.schemas.ts";

type CreateUserInput = {
	name: string;
	email: string;
	password: string;
};

export async function create(data: CreateUserInput) {
	return db.user.create({
		data,
		select: { id: true, name: true, email: true, role: true },
	});
}

export async function findByEmail(email: string) {
	return db.user.findUnique({
		where: { email },
	});
}

export async function findAll() {
	return db.user.findMany({
		select: { id: true, name: true, email: true, role: true },
	});
}

export async function update(data: UpdateUserInput, id: number) {
	return db.user.update({
		where: { id },
		data,
		select: { id: true, name: true, email: true, role: true },
	});
}

export async function deleteUser(id: number) {
	return db.user.delete({
		where: { id },
	});
}

export async function findUserByID(id: number) {
	return db.user.findUnique({
		where: { id },
	});
}
