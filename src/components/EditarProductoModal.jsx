import { useState, useEffect, useRef } from "react";
import {
    Button,
    Label,
    Modal,
    ModalBody,
    ModalHeader,
    TextInput,
    FileInput,
} from "flowbite-react";
import { productosService } from "../services/productos.service";

const EditarProductoModal = ({ open, onClose, onSuccess, productoId }) => {
    const nombreInputRef = useRef(null);

    const [formData, setFormData] = useState({
        Nombre: "",
        Descripcion: "",
        Precio: "",
        Stock: "",
        Imagen: null,
        Imagen_URL: null,
    });


    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!productoId || !open) return;

        const fetchProducto = async () => {
        try {
            setLoading(true);
            const data = await productosService.obtenerPorId(productoId);
            setFormData({
                Nombre: data.Nombre || "",
                Descripcion: data.Descripcion || "",
                Precio: data.Precio || "",
                Stock: data.Stock || "",
                Imagen: null, 
                Imagen_URL: data.Imagen_URL || null,
            });
        } catch (error) {
            console.error("❌ Error cargando producto:", error);
            alert("No se pudo cargar el producto");
        } finally {
            setLoading(false);
        }
        };

        fetchProducto();
    }, [productoId, open]);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData((prev) => ({
        ...prev,
        [name]: files ? files[0] : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
        await productosService.actualizar(productoId, formData);
        alert("✅ Producto actualizado con éxito");
        onSuccess?.();
        onClose();
        } catch (err) {
        console.error(err);
        alert("❌ Error al actualizar producto");
        }
    };

    return (
        <Modal
        show={open}
        size="lg"
        popup
        onClose={onClose}
        initialFocus={nombreInputRef}
        >
        <ModalHeader />
        <ModalBody>
            <form className="space-y-4" onSubmit={handleSubmit}>
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                Editar producto
            </h3>

            {loading ? (
                <p className="text-center">Cargando datos...</p>
            ) : (
                <>
                <div>
                    <Label htmlFor="Nombre" value="Nombre" />
                    <TextInput
                    id="Nombre"
                    name="Nombre"
                    value={formData.Nombre}
                    onChange={handleChange}
                    ref={nombreInputRef}
                    required
                    />
                </div>

                <div>
                    <Label htmlFor="Descripcion" value="Descripción" />
                    <TextInput
                    id="Descripcion"
                    name="Descripcion"
                    value={formData.Descripcion}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div>
                    <Label htmlFor="Precio" value="Precio" />
                    <TextInput
                    id="Precio"
                    name="Precio"
                    type="number"
                    value={formData.Precio}
                    onChange={handleChange}
                    required
                    />
                </div>

                <div>
                    <Label htmlFor="Stock" value="Stock" />
                    <TextInput
                    id="Stock"
                    name="Stock"
                    type="number"
                    value={formData.Stock}
                    onChange={handleChange}
                    required
                    />
                </div>
                
                    {formData.Imagen_URL && !formData.Imagen && (
                        <div className="mb-2">
                            <p>Imagen actual:</p>
                            <img
                                src={formData.Imagen_URL}
                                alt="Producto"
                                className="w-32 h-32 object-cover border"
                            />
                        </div>
                    )}

                <div>
                    <Label htmlFor="Imagen" value="Nueva imagen (opcional)" />
                    <FileInput id="Imagen" name="Imagen" onChange={handleChange} />
                </div>

                <div className="w-full flex justify-end gap-2">
                    <Button color="gray" onClick={onClose}>
                    Cancelar
                    </Button>
                    <Button
                    type="submit"
                    className="bg-gradient-to-r from-green-400 to-blue-500 text-white"
                    >
                    Guardar cambios
                    </Button>
                </div>
                </>
            )}
            </form>
        </ModalBody>
        </Modal>
    );
};

export default EditarProductoModal;
