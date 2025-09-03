import { useState, useRef } from "react";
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

const AgregarProductoModal = ({ open, onClose, onSuccess }) => {
    const nombreInputRef = useRef(null);

    const [formData, setFormData] = useState({
        Nombre: "",
        Descripcion: "",
        Precio: "",
        Stock: "",
        Imagen: null,
    });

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
        await productosService.crear(formData);
        alert("✅ Producto agregado con éxito");
        onSuccess?.();
        onClose();
        setFormData({
            Nombre: "",
            Descripcion: "",
            Precio: "",
            Stock: "",
            Imagen: null,
        });
        } catch (err) {
        console.error(err);
        alert("❌ Error al agregar producto");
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
                Agregar nuevo producto
            </h3>

            <div>
                <Label htmlFor="Nombre" value="Nombre" />
                <TextInput
                id="Nombre"
                name="Nombre"
                value={formData.Nombre}
                onChange={handleChange}
                ref={nombreInputRef}
                placeholder="Nombre"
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
                placeholder="Descripcion"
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
                placeholder="Precio"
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
                placeholder="Stock"
                required
                />
            </div>

            <div>
                <Label htmlFor="Imagen" value="Imagen" />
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
                Guardar
                </Button>
            </div>
            </form>
        </ModalBody>
        </Modal>
    );
};

export default AgregarProductoModal;
