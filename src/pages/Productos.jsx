import React, { useEffect, useState } from "react";
import { productosService } from "../services/productos.service";
import CardProducto from "../components/CardProducto";

const Productos = () => {
    const [productos, setProductos] = useState([]);

    const fetchProductos = async () => {
        try {
        const data = await productosService.listar();
        setProductos(data);
        console.log(data);
        } catch (error) {
        console.error("Error al obtener productos:", error);
        }
    };

    useEffect(() => {
        fetchProductos();
    }, []);

    return (
        <div className="min-h-screen w-full p-6 flex justify-center items-start relative">
            <div
            className="grid gap-6 w-full max-w-6xl 
                        grid-cols-1 
                        sm:grid-cols-2 
                        lg:grid-cols-4 
                        mt-20"
            >
            {productos.slice(0, 4).map((producto) => (
                <div key={producto.Id_Producto}>
                <CardProducto producto={producto} />
                </div>
            ))}
            </div>
        </div>
    );
};

export default Productos;
