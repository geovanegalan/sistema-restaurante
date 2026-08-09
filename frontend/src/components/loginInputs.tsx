import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { toast } from "sonner";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

function LoginInputs() {
	const schema = z.object({
		email: z.email(),
		password: z.string().min(6),
	});

	const navigate = useNavigate();

	type LoginInput = z.infer<typeof schema>;

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
	});

	async function onSubmit(data: LoginInput) {
		try {
			const response = await api("/login", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});

			console.log(response);
			localStorage.setItem("token", response.token);

			navigate("/mainpage");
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
				className="bg-on-primary h-10 p-2 border-b focus:outline-none col-span-2 "
				type="email"
				placeholder="Email Address"
				{...register("email")}
			/>
			{errors.email && (
				<p className="text-error text-xs col-span-1">{errors.email.message}</p>
			)}
			<input
				className="bg-on-primary h-10 p-2 border-b focus:outline-none col-span-2 "
				type="password"
				placeholder="Password"
				{...register("password")}
			/>
			{errors.password && (
				<p className="text-error text-xs col-span-1">
					{errors.password.message}
				</p>
			)}

			<div className="flex justify-between items-center col-span-2">
				<label className="flex items-center gap-2">
					<input
						type="checkbox"
						className="size-4 accent-primary focus:ring-2 focus:ring-primary/20"
					/>
					Remember me
				</label>

				<a className="text-primary hover:underline underline-offset-4 hover:cursor-pointer">
					Forgot Password?
				</a>
			</div>

			<button
				type="submit"
				className="col-span-2 w-full h-15 bg-wine-button text-on-secondary font-semibold hover:cursor-pointer"
			>
				Log In
			</button>
		</form>
	);
}

export default LoginInputs;
