const API_URL = import.meta.env.VITE_API_URL;

export async function api(path: string, options?: RequestInit) {
	const response = await fetch(`${API_URL}${path}`, options);

	if (!response.ok) throw new Error(`Erro na requisição! ${response.status}`);

	return response.json();
}
