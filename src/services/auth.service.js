import api from "./api";

const AUTH_URL = "/auth";

export const authService = {
	register: async (data) => {
		const res = await api.post(`${AUTH_URL}/register`, data);
		return res.data;
	},

	login: async (data) => {
		const res = await api.post(`${AUTH_URL}/login`, data);

		if (res.data.token) {
			localStorage.setItem("token", res.data.token);
		}

		return res.data;
	},

	getUser: async () => {
		const res = await api.get(`${AUTH_URL}/me`);
		return res.data;
	},

	logout: () => {
		localStorage.removeItem("token");
	},
};
