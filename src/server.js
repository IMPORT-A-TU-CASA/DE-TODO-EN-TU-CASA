// Importar dependencias
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Configurar variables de entorno
dotenv.config();

// Crear la app
const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middleware para permitir JSON
app.use(express.json());

// Conexión a MongoDB Atlas
mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB Atlas"))
  .catch((error) => console.error("❌ Error al conectar con MongoDB:", error));

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente 🚀");
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});