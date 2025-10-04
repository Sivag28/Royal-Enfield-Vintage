module.exports = {
content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
theme: {
extend: {
fontFamily: {
vintage: ["'Playfair Display'", 'serif'],
mono: ["'Courier Prime'", 'monospace'],
},
colors: {
sepia: '#6b3b07',
brass: '#b08d57',
parchment: '#f5efe4',
},
backgroundImage: {
'parchment': "url('/parchment.jpg')",
},
},
},
plugins: [],
}