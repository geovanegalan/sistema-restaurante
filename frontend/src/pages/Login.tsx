import { useState } from "react";
import "../styles/login.css";
import Logo from "../components/Logo.tsx";
import SignupInputs from "../components/signupInputs.tsx";
import LoginInputs from "../components/loginInputs.tsx";
import { Toaster } from "sonner";

function Login() {
	const [abaAtiva, setAbaAtiva] = useState<"login" | "signup">("login");
	function changeInputs(id: "login" | "signup") {
		setAbaAtiva(id);
	}

	return (
		<div className="w-screen h-screen antialiased bg-background flex gap-10">
			<div className="image-container w-1/2 h-full"></div>

			<div className="w-1/2 h-full flex flex-col justify-center items-center gap-7">
				<div className="flex flex-col justify-center items-center gap-2">
					<Logo />
					<h1 className="text-primary text-3xl font-display-inter font-medium">
						Gourmet Reserve
					</h1>
					<p className="text-primary"> Excellence in every reservation</p>
				</div>

				<div className="w-3/6 flex" role="tablist">
					<button
						role="tab"
						onClick={() => changeInputs("login")}
						id="login"
						aria-selected={abaAtiva === "login"}
						className={`flex-1 flex justify-center font-inter text-xs text-primary font-semibold border-b-2 hover:cursor-pointer pb-2 ${
							abaAtiva === "login" ? "border-outline" : "border-outline-variant"
						}`}
					>
						Log in
					</button>

					<button
						role="tab"
						onClick={() => changeInputs("signup")}
						id="signup"
						aria-selected={abaAtiva === "signup"}
						className={`flex-1 flex justify-center font-inter text-xs text-primary font-semibold border-b-2 hover:cursor-pointer pb-2 ${
							abaAtiva === "signup"
								? "border-outline"
								: "border-outline-variant"
						}`}
					>
						Sign up
					</button>
				</div>

				<div className="w-3/6">
					{abaAtiva === "signup" ? <SignupInputs /> : <LoginInputs />}
				</div>
			</div>

			<Toaster />
		</div>
	);
}

export default Login;
