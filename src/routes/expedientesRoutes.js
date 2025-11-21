const express = require("express");
const router = express.Router();
const controller = require("../controllers/expedientesController");

const { verifyToken, verifyRole } = require("../middlewares/auth");

router.post("/", verifyToken, verifyRole("TECNICO"), controller.crear);

router.put("/:id/aprobar", verifyToken, verifyRole("COORDINADOR"), controller.aprobar);

router.put("/:id/rechazar", verifyToken, verifyRole("COORDINADOR"), controller.rechazar);

router.get("/", verifyToken, controller.listar);

router.get("/:id", verifyToken, controller.obtenerUno);

router.get("/:id", verifyToken, controller.obtener);

module.exports = router;