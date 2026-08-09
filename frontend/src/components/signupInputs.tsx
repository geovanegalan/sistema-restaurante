import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { api } from "../services/api";
import { toast } from "sonner";

function SignupInputs() {
	const schema = z.object({
		name: z.string().min(2),
		lastName: z.string().min(2).max(30),
		password: z.string().min(6),
		email: z.email(),
	});

	type SignupInput = z.infer<typeof schema>;

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
	});

	async function onSubmit(data: SignupInput) {
		const user = {
			name: `${data.name} ${data.lastName}`,
			email: data.email,
			password: data.password,
		};

		try {
			await api("/register", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(user),
			});

			toast.success("Cadastro realizado com sucesso!");
		} catch (error: unknown) {
			const errorMessage =
				error instanceof Error ? error.message : "Erro inesperado";

			toast.error("Erro", {
				description: errorMessage,
				duration: 30,
				className:
					"bg-white border border-red-200 shadow-2xl rounded-xl p-4 flex flex-col items-center text-center",
			});
		}
	}

	return (
		<form
			noValidate
			className="grid grid-cols-2 gap-5 w-full"
			onSubmit={handleSubmit(onSubmit)}
		>
			<input
				className="bg-on-primary h-10 p-2 border-b focus:outline-none "
				type="text"
				placeholder="First Name"
				{...register("name")}
			/>
			{errors.name && (
				<p className="text-error text-xs col-span-1">{errors.name.message}</p>
			)}
			<input
				className="bg-on-primary h-10 p-2 border-b focus:outline-none"
				type="text"
				placeholder="Last Name"
				{...register("lastName")}
			/>
			{errors.lastName && (
				<p className="text-error text-xs col-span-1">
					{errors.lastName.message}
				</p>
			)}
			<input
				className="bg-on-primary h-10 p-2 border-b focus:outline-none col-span-2 "
				type="email"
				placeholder="Email Address"
				{...register("email")}
			/>
			{errors.email && (
				<p className="text-error text-xs col-span-2">{errors.email.message}</p>
			)}
			<input
				className="bg-on-primary h-10 p-2 border-b focus:outline-none col-span-2 "
				type="password"
				placeholder="Password"
				{...register("password")}
			/>
			{errors.password && (
				<p className="text-error text-xs col-span-2">
					{errors.password.message}
				</p>
			)}
			<button
				type="submit"
				className="col-span-2 w-full h-15 bg-wine-button text-on-secondary font-semibold hover:cursor-pointer"
			>
				Create Account
			</button>

			<p className=" text-on-tertiary-fixed col-span-2 text-center hover:cursor-pointer">
				By signing up, you agree to our Terms & Privacy Policy.
			</p>
		</form>
	);
}

export default SignupInputs;
