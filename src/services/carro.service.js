import api from "./api";

const CARRITO_URL = "/carro";

export const carritoService = {
    obtenerCarro: async () => {
        const res = await api.get(CARRITO_URL);
        return res.data;
    },

    agregarOActualizar: async (data) => {
        const res = await api.post(CARRITO_URL, data);
        return res.data;
    },

    eliminar: async (Id_Producto) => {
        const res = await api.delete(`${CARRITO_URL}/${Id_Producto}`);
        return res.data;
    },
};
