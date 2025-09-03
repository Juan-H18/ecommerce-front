import React, { useState } from "react";
import { Card } from "flowbite-react";
import { carritoService } from "../services/carro.service";

const CardProducto = ({ producto, onAgregar }) => {
    const [cantidad, setCantidad] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleAgregar = async () => {
        if (cantidad < 1) {
        alert("La cantidad debe ser al menos 1");
        return;
        }

        try {
        setLoading(true);
        const data = {
            Id_Producto: producto.Id_Producto,
            Cantidad: Number(cantidad),
        };
        const res = await carritoService.agregarOActualizar(data);

        alert(`✅ Producto agregado al carrito: ${producto.Nombre}`);
        
        setCantidad(0);

        onAgregar?.(res);
        } catch (error) {
        console.error("Error agregando al carrito:", error);
        const msg = error.response?.data?.message || "Ocurrió un error";
        alert(`❌ ${msg}`);
        } finally {
        setLoading(false);
        }
    };

    return (
        <Card className="rounded-2xl shadow-lg">
        <img
            src={producto.Imagen_URL}
            className="w-full h-40 object-cover rounded-t-2xl"
        />
        <div className="p-4">
            <h5 className="text-xl font-bold tracking-tight text-gray-900">
            {producto.Nombre}
            </h5>
            <p className="text-gray-600">{producto.Descripcion}</p>
            <p className="text-lg font-semibold text-gray-900">${producto.Precio}</p>
            <p className="text-gray-600">Stock: {producto.Stock}</p>

            <div className="mt-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
                Cantidad
            </label>
            <input
                type="number"
                min="0"
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
                className="w-20 p-2 border border-blue-900 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-700"
            />
            </div>

            <button
            onClick={handleAgregar}
            disabled={loading || cantidad < 1}
            className={`mt-4 w-full py-2 px-4 rounded-lg text-white ${
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
            >
            {loading ? "Agregando..." : "Agregar al carrito"}
            </button>
        </div>
        </Card>
    );
};

export default CardProducto;
