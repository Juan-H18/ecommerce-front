import api from "./api";

const ORDEN_URL = "/orden";

export const ordenService = {
    crearOrden: async () => {
        const res = await api.post(ORDEN_URL);
        return res.data;
    },

    obtenerOrdenes: async () => {
        const res = await api.get(ORDEN_URL);
        return res.data;
    },
};
