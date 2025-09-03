import React, { useState } from "react";
import {
    Navbar,
    NavbarBrand,
    NavbarCollapse,
    NavbarLink,
    NavbarToggle,
    Button,
} from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";
import { HiShoppingCart } from "react-icons/hi";
import CarritoDrawer from "./CarritoDrawer";

const AppNavbar = ({ onLogout }) => {
    const navigate = useNavigate();
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("token");
        onLogout();
        navigate("/login");
    };

    return (
        <>
        <Navbar
            fluid
            rounded={false}
            className="fixed top-0 left-0 z-50 w-full shadow-md bg-white dark:bg-gray-900"
        >
            <NavbarBrand as={Link} to="/home">
            <img src="/favicon.svg" className="mr-3 h-6 sm:h-9" alt="Logo" />
            <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
                Mi App
            </span>
            </NavbarBrand>
            <NavbarToggle />
            <NavbarCollapse>
            <NavbarLink as={Link} to="/productos">
                Productos
            </NavbarLink>
            <NavbarLink as={Link} to="/admin">
                Admin Panel
            </NavbarLink>
            <NavbarLink as={Link} to="/ordenes">
                Mis Ordenes
            </NavbarLink>
            <NavbarLink
                as="button"
                onClick={handleLogout}
                className="cursor-pointer text-red-600 dark:text-red-400"
            >
                Cerrar Sesión
            </NavbarLink>

                <HiShoppingCart className="text-2xl" onClick={() => setIsDrawerOpen(true)}/>
            </NavbarCollapse>
        </Navbar>

        <CarritoDrawer
            isOpen={isDrawerOpen}
            onClose={() => setIsDrawerOpen(false)}
        />
        </>
    );
};

export default AppNavbar;
