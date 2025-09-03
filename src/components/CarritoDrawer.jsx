import { Drawer, DrawerHeader, DrawerItems, Button } from "flowbite-react";
import { useEffect, useState } from "react";
import { carritoService } from "../services/carro.service";
import { ordenService } from "../services/ordenes.service";

const CarritoDrawer = ({ isOpen, onClose }) => {
    const [carrito, setCarrito] = useState([]);

    const fetchCarrito = async () => {
        try {
        const data = await carritoService.obtenerCarro();
        const items = data.map((item) => ({
            id: item.Id_Carro_Item,
            cantidad: item.Cantidad,
            nombre: item.Producto.Nombre,
            precio: Number(item.Producto.Precio),
            imagen: item.Producto.Imagen_URL,
        }));
        setCarrito(items);
        } catch (error) {
        console.error("Error cargando carrito:", error);
        }
    };

    useEffect(() => {
        if (isOpen) fetchCarrito();
    }, [isOpen]);

    const handleEliminar = async (id, nombre) => {
        if (!window.confirm(`¿Deseas eliminar "${nombre}" del carrito?`)) return;
        try {
        await carritoService.eliminar(id);
        fetchCarrito();
        } catch (error) {
        console.error("Error eliminando producto del carrito:", error);
        alert("No se pudo eliminar el producto");
        }
    };

    const handleCrearOrden = async () => {
        if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
        }

        try {
        const res = await ordenService.crearOrden();
        alert(`Orden creada correctamente. ID: ${res.Id_Orden}`);
        fetchCarrito();
        onClose();
        } catch (error) {
        console.error("Error al crear la orden:", error);
        alert(error.response?.data?.message || "No se pudo crear la orden");
        }
    };

    const total = carrito.reduce((sum, prod) => sum + prod.precio * prod.cantidad, 0);

    return (
        <Drawer
        open={isOpen}
        onClose={onClose}
        position="right"
        className="!w-full max-w-[90vw] sm:max-w-xs md:max-w-sm lg:max-w-md xl:max-w-lg"
        >
        <DrawerHeader title="Carrito de compras" />
        <DrawerItems>
            <div className="flex flex-col gap-4 p-6">
            {carrito.length === 0 ? (
                <p className="text-center text-gray-500">No hay productos en el carrito</p>
            ) : (
                carrito.map((prod) => (
                <div key={prod.id} className="flex justify-between items-center border-b pb-3">
                    <div className="flex items-center gap-3">
                    <img
                        src={prod.imagen}
                        alt={prod.nombre}
                        className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                        <p className="font-medium">{prod.nombre}</p>
                        <p className="text-sm text-gray-500">Cantidad: {prod.cantidad}</p>
                    </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                    <p className="font-semibold text-lg">${prod.precio * prod.cantidad}</p>
                    <button
                        onClick={() => handleEliminar(prod.id, prod.nombre)}
                        className="text-sm text-red-600 hover:text-red-800"
                    >
                        Eliminar
                    </button>
                    </div>
                </div>
                ))
            )}

            {carrito.length > 0 && (
                <>
                <div className="flex justify-between mt-6 font-bold text-lg">
                    <span>Total:</span>
                    <span>${total}</span>
                </div>
                <Button
                    onClick={handleCrearOrden}
                    className="mt-4 w-full bg-blue-600 hover:bg-blue-700"
                >
                    Hacer Orden
                </Button>
                </>
            )}
            </div>
        </DrawerItems>
        </Drawer>
    );
};

export default CarritoDrawer;
