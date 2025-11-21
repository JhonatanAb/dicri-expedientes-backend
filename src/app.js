const express = require("express");
const cors = require("cors");

const expedientesRoutes = require("./routes/expedientesRoutes");
const indiciosRoutes = require("./routes/indiciosRoutes");
const authRoutes = require("./routes/authRoutes");
const bitacoraRoutes = require("./routes/bitacoraRoutes");



const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/expedientes", expedientesRoutes);
app.use("/api/indicios", indiciosRoutes);
app.use("/api/bitacora", bitacoraRoutes);

module.exports = app;