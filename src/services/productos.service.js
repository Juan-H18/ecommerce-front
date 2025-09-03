import api from "./api";

const PRODUCT_URL = "/productos";

export const productosService = {
    listar: async () => {
        const res = await api.get(PRODUCT_URL);
        return res.data;
    },

    obtenerPorId: async (id) => {
        const res = await api.get(`${PRODUCT_URL}/${id}`);
        return res.data;
    },

    crear: async (data) => {
        const formData = new FormData();
        Object.keys(data).forEach((key) => {
        formData.append(key, data[key]);
        });

        const res = await api.post(PRODUCT_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        });

        return res.data;
    },

    actualizar: async (id, data) => {
        const formData = new FormData();
        Object.keys(data).forEach((key) => {
        formData.append(key, data[key]);
        });

        const res = await api.put(`${PRODUCT_URL}/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        });

        return res.data;
    },

    eliminar: async (id) => {
        const res = await api.delete(`${PRODUCT_URL}/${id}`);
        return res.data;
    },
};
