function SignupInputs() {
	return (
		<form noValidate className="grid grid-cols-2 gap-5 w-full">
			<input
				className="bg-on-primary h-10 p-2 border-b focus:outline-none"
				type="text"
				name="first-name"
				id="first-name"
				placeholder="First Name"
				pattern="^[A-Za-zÀ-ÿ]+$"
				required
			/>
			<input
				className="bg-on-primary h-10 p-2 border-b focus:outline-none"
				type="text"
				name="last-name"
				id="last-name"
				placeholder="Last Name"
				pattern="^[A-Za-zÀ-ÿ ]+$"
				required
			/>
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
