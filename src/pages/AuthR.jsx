import React, { useState } from "react";
import { authService } from "../services/auth.service";
import { useNavigate } from "react-router-dom";
import { Label, TextInput, Button } from "flowbite-react";

const AuthRPage = ({ onAuthSuccess }) => {
    const navigate = useNavigate();

    const [registerData, setRegisterData] = useState({
        Nombre: "",
        Correo: "",
        Password: "",
    });

    const handleRegisterChange = (e) => {
        setRegisterData({ ...registerData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
        await authService.register(registerData);
        alert("✅ Registro exitoso. Ahora inicia sesión.");
        navigate("/login");
        } catch (err) {
        console.error(err);
        alert("❌ Error en el registro");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <form
            onSubmit={handleRegister}
            className="w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 flex flex-col gap-4"
        >
            <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-white">
            Crear cuenta
            </h1>

            <div>
            <Label htmlFor="Nombre" value="Nombre completo" />
            <TextInput
                id="Nombre"
                name="Nombre"
                type="text"
                placeholder="Juan Pérez"
                value={registerData.Nombre}
                onChange={handleRegisterChange}
                required
            />
            </div>

            <div>
            <Label htmlFor="Correo" value="Correo electrónico" />
            <TextInput
                id="Correo"
                name="Correo"
                type="email"
                placeholder="name@ejemplo.com"
                value={registerData.Correo}
                onChange={handleRegisterChange}
                required
            />
            </div>
            
            <div>
            <Label htmlFor="Password" value="Contraseña" />
            <TextInput
                id="Password"
                name="Password"
                type="password"
                placeholder="••••••••"
                value={registerData.Password}
                onChange={handleRegisterChange}
                required
            />
            </div>

            <Button type="submit" className="w-full">
            Registrarme
            </Button>
        </form>
        </div>
    );
};

export default AuthRPage;
