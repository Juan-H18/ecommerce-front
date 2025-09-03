import React, { useState } from "react";
import { authService } from "../services/auth.service";
import { useNavigate } from "react-router-dom";
import { Label, TextInput, Button } from "flowbite-react";

const AuthLPage = ({ onAuthSuccess }) => {
    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        Correo: "",
        Password: "",
    });

    const handleLoginChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
        const data = await authService.login(loginData);
        alert(`✅ Bienvenido ${data.usuario.Nombre}`);
        onAuthSuccess();
        navigate("/home");
        } catch (err) {
        console.error(err);
        alert("❌ Credenciales inválidas");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <form
            onSubmit={handleLogin}
            className="w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 flex flex-col gap-4"
        >
            <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-white">
            Iniciar sesión
            </h1>

            <div>
            <Label htmlFor="Correo" value="Correo electrónico" />
            <TextInput
                id="Correo"
                name="Correo"
                type="email"
                placeholder="name@ejemplo.com"
                value={loginData.Correo}
                onChange={handleLoginChange}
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
                value={loginData.Password}
                onChange={handleLoginChange}
                required
            />
            </div>

            <Button type="submit" className="w-full">
            Ingresar
            </Button>
        </form>
        </div>
    );
};

export default AuthLPage;
