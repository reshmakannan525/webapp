/** @type {import('tailwindcss').Config} */
module.exports = {
content: [
"./App.{js,jsx}",
"./screens/**/*.{js,jsx}",
"./components/**/*.{js,jsx}",
"./src/**/*.{js,jsx}",
],
// REQUIRED for dark mode toggle to work
darkMode: "class",
presets: [require("nativewind/preset")],
theme: {
extend: {
colors: {
primary: {
500: "#3b82f6",
600: "#2563eb",
700: "#1d4ed8",
},
},
},
},
plugins: [],
};