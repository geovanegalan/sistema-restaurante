function LoginInputs() {
	return (
		<form noValidate className="grid grid-cols-2 gap-5 w-full">
			<input
				className="bg-on-primary h-10 p-2 border-b focus:outline-none col-span-2 "
				type="email"
				name="email"
				id="email"
				placeholder="Email Address"
				required
			/>
			<input
				className="bg-on-primary h-10 p-2 border-b focus:outline-none col-span-2 "
				type="password"
				name="password"
				id="password"
				placeholder="Password"
				required
			/>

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
