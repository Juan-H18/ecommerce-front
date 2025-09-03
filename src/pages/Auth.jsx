import React, { useState } from "react";
import { authService } from "../services/auth.service";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

const AuthPage = ({ onAuthSuccess }) => {
    const navigate = useNavigate();

    const [registerData, setRegisterData] = useState({
        Nombre: "",
        Correo: "",
        Password: "",
    });

    const [loginData, setLoginData] = useState({
        Correo: "",
        Password: "",
    });

    const handleRegisterChange = (e) => {
        setRegisterData({ ...registerData, [e.target.name]: e.target.value });
    };

    const handleLoginChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
        await authService.register(registerData);
        alert("Registro exitoso. Ahora inicia sesión.");
        } catch (err) {
        console.error(err);
        alert("Error en el registro");
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
        const data = await authService.login(loginData);
        alert(`Bienvenido ${data.usuario.Nombre}`);
        
        onAuthSuccess(); 

        navigate("/home"); 

        } catch (err) {
        console.error(err);
        alert("Credenciales inválidas");
        }
    };

    return (
        <div className="main">
        <input type="checkbox" id="chk" aria-hidden="true" />
        <div className="signup">
            <form onSubmit={handleRegister}>
            <label htmlFor="chk" aria-hidden="true">
                Registrese
            </label>
            <input
                type="text"
                name="Nombre"
                placeholder="Nombre"
                required
                onChange={handleRegisterChange}
            />
            <input
                type="email"
                name="Correo"
                placeholder="Correo"
                required
                onChange={handleRegisterChange}
            />
            <input
                type="password"
                name="Password"
                placeholder="Contraseña"
                required
                onChange={handleRegisterChange}
            />
            <button type="submit">Sign up</button>
            </form>
        </div>

        <div className="login">
            <form onSubmit={handleLogin}>
            <label htmlFor="chk" aria-hidden="true">
                Iniciar Sesión
            </label>
            <input
                type="email"
                name="Correo"
                placeholder="Correo"
                required
                onChange={handleLoginChange}
            />
            <input
                type="password"
                name="Password"
                placeholder="Contraseña"
                required
                onChange={handleLoginChange}
            />
            <button type="submit">Login</button>
            </form>
        </div>
        </div>
    );
};

export default AuthPage;