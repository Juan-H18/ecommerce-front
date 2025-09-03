import React, { useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeadCell,
    TableRow,
    Button,
} from "flowbite-react";
import { productosService } from "../services/productos.service";
import AgregarProductoModal from "../components/AgregarProductoModal";
import EditarProductoModal from "../components/EditarProductoModal";

const AdminPanel = () => {
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openAgregar, setOpenAgregar] = useState(false);

    const [openEditar, setOpenEditar] = useState(false);
    const [productoEditId, setProductoEditId] = useState(null);

    const fetchProductos = async () => {
        try {
            setLoading(true);
            const data = await productosService.listar();
            setProductos(data);
        } catch (error) {
            console.error("Error cargando productos:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProductos();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;
        try {
            await productosService.eliminar(id);
            alert("✅ Producto Eliminado");
            fetchProductos();
        } catch (error) {
            console.error("Error eliminando producto:", error);
        }
    };

    const handleEdit = (id) => {
        setProductoEditId(id);
        setOpenEditar(true);
    };

    const handleSuccess = () => {
        fetchProductos();
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">📦 Admin Panel - Productos</h1>
                <Button
                    onClick={() => setOpenAgregar(true)}
                    className="bg-gradient-to-r from-green-400 to-blue-500 text-white"
                >
                    ➕ Agregar producto
                </Button>
            </div>

            <div className="overflow-x-auto">
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableHeadCell>ID</TableHeadCell>
                            <TableHeadCell>Nombre</TableHeadCell>
                            <TableHeadCell>Precio</TableHeadCell>
                            <TableHeadCell>Stock</TableHeadCell>
                            <TableHeadCell>Acciones</TableHeadCell>
                        </TableRow>
                    </TableHead>
                    <TableBody className="divide-y">
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center">
                                    Cargando productos...
                                </TableCell>
                            </TableRow>
                        ) : productos.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center">
                                    No hay productos registrados
                                </TableCell>
                            </TableRow>
                        ) : (
                            productos.map((prod) => (
                                <TableRow
                                    key={prod.Id_Producto}
                                    className="bg-white dark:border-gray-700 dark:bg-gray-800"
                                >
                                    <TableCell>{prod.Id_Producto}</TableCell>
                                    <TableCell>{prod.Nombre}</TableCell>
                                    <TableCell>${prod.Precio}</TableCell>
                                    <TableCell>{prod.Stock}</TableCell>
                                    <TableCell>
                                        <div className="flex gap-2">
                                            <Button
                                                size="xs"
                                                color="warning"
                                                onClick={() => handleEdit(prod.Id_Producto)}
                                            >
                                                ✏️ Editar
                                            </Button>
                                            <Button
                                                size="xs"
                                                color="failure"
                                                onClick={() => handleDelete(prod.Id_Producto)}
                                            >
                                                🗑️ Eliminar
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            <AgregarProductoModal
                open={openAgregar}
                onClose={() => setOpenAgregar(false)}
                onSuccess={handleSuccess}
            />

            <EditarProductoModal
                open={openEditar}
                onClose={() => setOpenEditar(false)}
                onSuccess={handleSuccess}
                productoId={productoEditId}
            />
        </div>
    );
};

export default AdminPanel;
