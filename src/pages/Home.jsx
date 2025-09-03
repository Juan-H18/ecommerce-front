import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        if (!localStorage.getItem("token")) {
        navigate("/auth");
        }
    }, [navigate]);

    return (
        <>
        <div className="p-6">
            <h1 className="text-2xl font-bold">Bienvenido al Home</h1>
            <p className="mt-4">Aquí irá tu contenido protegido.</p>
        </div>
        </>
    );
};

export default HomePage;
