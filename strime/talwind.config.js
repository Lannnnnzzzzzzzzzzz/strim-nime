/** @type {import('tailwindcss').Config} */
module.exports = {
content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}"],
theme: {
extend: {
colors: {
primary: '#06b6d4', // cyan-ish accent
surface: '#0f1724'
}
}
},
plugins: []
}