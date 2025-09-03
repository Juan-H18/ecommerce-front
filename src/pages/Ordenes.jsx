import React, { useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeadCell,
    TableRow,
    Button
} from "flowbite-react";
import { ordenService } from "../services/ordenes.service";

const Ordenes = () => {
    const [ordenes, setOrdenes] = useState([]);
    const [expanded, setExpanded] = useState(null);

    const fetchOrdenes = async () => {
        try {
        const data = await ordenService.obtenerOrdenes();
        setOrdenes(data);
        } catch (error) {
        console.error("Error obteniendo órdenes:", error);
        }
    };

    useEffect(() => {
        fetchOrdenes();
    }, []);

    const toggleExpand = (id) => {
        setExpanded(expanded === id ? null : id);
    };

    return (
        <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Mis Órdenes</h2>
        <div className="overflow-x-auto">
            <Table>
            <TableHead>
                <TableRow>
                <TableHeadCell>Id Orden</TableHeadCell>
                <TableHeadCell>Total</TableHeadCell>
                <TableHeadCell>Estado</TableHeadCell>
                <TableHeadCell>Fecha</TableHeadCell>
                <TableHeadCell>Detalles</TableHeadCell>
                </TableRow>
            </TableHead>
            <TableBody className="divide-y">
                {ordenes.map((orden) => (
                <React.Fragment key={orden.Id_Orden}>

                <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                    {orden.Id_Orden}
                </TableCell>
                <TableCell>${orden.Total}</TableCell>
                <TableCell>{orden.Estado || "Completada"}</TableCell>
                <TableCell>
                    {new Date(orden.createdAt).toLocaleDateString("es-CO", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    })}
                </TableCell>
                <TableCell>
                    <Button
                    size="xs"
                    onClick={() => toggleExpand(orden.Id_Orden)}
                    >
                    {expanded === orden.Id_Orden ? "Ocultar" : "Ver Detalles"}
                    </Button>
                </TableCell>
                </TableRow>

                    {expanded === orden.Id_Orden && (
                    <TableRow className="bg-gray-50 dark:bg-gray-900">
                        <TableCell colSpan={5}>
                        <div className="overflow-x-auto mt-2">
                            <Table>
                            <TableHead>
                                <TableRow>
                                <TableHeadCell>Producto</TableHeadCell>
                                <TableHeadCell>Cantidad</TableHeadCell>
                                <TableHeadCell>Precio Unitario</TableHeadCell>
                                <TableHeadCell>Total</TableHeadCell>
                                </TableRow>
                            </TableHead>
                            <TableBody className="divide-y">
                                {orden.OrdenItems.map((item) => (
                                <TableRow
                                    key={item.Id_Producto}
                                    className="bg-white dark:border-gray-700 dark:bg-gray-800"
                                >
                                    <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                                    {item.Producto.Nombre}
                                    </TableCell>
                                    <TableCell>{item.Cantidad}</TableCell>
                                    <TableCell>${item.Precio_Unitario}</TableCell>
                                    <TableCell>
                                    ${item.Cantidad * item.Precio_Unitario}
                                    </TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                            </Table>
                        </div>
                        </TableCell>
                    </TableRow>
                    )}
                </React.Fragment>
                ))}
            </TableBody>
            </Table>
        </div>
        </div>
    );
};

export default Ordenes;
