const API_URL = import.meta.env.VITE_API_URL;

export async function api(path: string, options?: RequestInit) {
	const token = localStorage.getItem("token");

	const headers = {
		...options?.headers,
		...(token ? { Authorization: `Bearer ${token}` } : {}),
	};

	const response = await fetch(`${API_URL}${path}`, {
		...options,
		headers,
	});

	if (!response.ok) {
		let message = `Erro na requisição! ${response.status}`;

		try {
			const errorBody = await response.json();
			if (errorBody?.message) {
				message = errorBody.message;
			}
		} catch {
			throw new Error(`Erro na requisição! ${response.status}`);
		}

		throw new Error(message);
	}

	return response.json();
}
