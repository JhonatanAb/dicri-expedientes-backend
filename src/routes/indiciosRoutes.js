const express = require("express");
const router = express.Router();

const controller = require("../controllers/indiciosController");

const { verifyToken, verifyRole } = require("../middlewares/auth");

router.post("/", verifyToken, verifyRole("TECNICO"), controller.crear);

router.get("/:id_expediente", verifyToken, controller.listarPorExpediente);

router.delete("/:id_indicio", verifyToken, verifyRole("COORDINADOR"), controller.eliminar);

module.exports = router;