const service = require("../services/bitacoraService");

module.exports = {
  obtenerPorExpediente: async (req, res) => {
    try {
      const { id_expediente } = req.params;
      const data = await service.obtenerBitacora(id_expediente);
      res.json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  listar: async (req, res) => {
    try {
      const data = await service.listarBitacoras();
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
  
};

