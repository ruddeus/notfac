const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Tu array de datos
let productos = [
  { id: 1, nombre: "Mate", precio: 1500 },
  { id: 2, nombre: "Teclado", precio: 45000 },
  { id: 3, nombre: "Monitor", precio: 120000 },
];

// Escribí tus endpoints acá ↓




// ─────────────────────────────
app.listen(3000, () => console.log("http://localhost:3000"));
