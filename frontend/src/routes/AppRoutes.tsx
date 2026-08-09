import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import MainPage from "../pages/MainPage";
import ProtectedRoute from "../components/ProtectedRoutes";

function AppRoutes() {
	return (
		<Routes>
			<Route path="/login" element={<Login />} />

			<Route element={<ProtectedRoute />}>
				<Route path="/mainpage" element={<MainPage />} />
			</Route>
		</Routes>
	);
}

export default AppRoutes;
