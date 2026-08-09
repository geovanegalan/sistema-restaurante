import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import MainPage from "../pages/MainPage";

function AppRoutes() {
	return (
		<Routes>
			<Route path="/login" element={<Login />} />
			<Route path="/mainpage" element={<MainPage />} />
		</Routes>
	);
}

export default AppRoutes;
