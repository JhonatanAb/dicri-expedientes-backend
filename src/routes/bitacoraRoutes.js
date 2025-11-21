const express = require("express");
const router = express.Router();
const controller = require("../controllers/bitacoraController");
const { verifyToken } = require("../middlewares/auth");

router.get("/", verifyToken, controller.listar);

router.get("/:id_expediente", verifyToken, controller.obtenerPorExpediente);

module.exports = router;