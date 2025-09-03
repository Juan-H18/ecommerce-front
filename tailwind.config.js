const flowbiteReact = require("flowbite-react/plugin/tailwindcss");

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [// <--- Asegúrate de que esta línea esté correcta
    "./src/**/*.{js,jsx,ts,tsx}", ".flowbite-react\\class-list.json"],
    theme: {
        extend: {},
    },
    plugins: [flowbiteReact],
}