import axios from "axios";
import { authService } from "../auth/authService";

async function authorizedInstance(baseURL: string) {
	const user = await authService.getUser();
	const token = user?.access_token;

	const instance = axios.create({
		baseURL,
		headers: {
			"Content-Type": "application/json",
			...(token ? { Authorization: `Bearer ${token}` } : {})
		}
	});

	return instance;
}

export async function documentsApi() {
	return await authorizedInstance(import.meta.env.VITE_DOCUMENTS_API);
}

export async function hrApi() {
	return await authorizedInstance(import.meta.env.VITE_HR_API);
}
