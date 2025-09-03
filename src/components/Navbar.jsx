import React from "react";
import { Navbar } from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";

const AppNavbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/auth");
    };

    return (
        <Navbar fluid rounded className="bg-gray-800">
        <Navbar.Brand>
            <span className="self-center whitespace-nowrap text-xl font-semibold text-white">
            MiApp
            </span>
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
            <Link to="/productos" className="text-white hover:text-blue-400">
            Productos
            </Link>
            <Link to="/perfil" className="text-white hover:text-blue-400">
            Perfil
            </Link>
            <button
            onClick={handleLogout}
            className="text-white hover:text-red-400"
            >
            Cerrar sesión
            </button>
        </Navbar.Collapse>
        </Navbar>
    );
};

export default AppNavbar;
