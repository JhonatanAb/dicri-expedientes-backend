const service = require("../services/expedientesService");

module.exports = {
    crear: async (req, res) => {
        try {
            const { numero_expediente, tecnico_registra } = req.body;
            const data = await service.crearExpediente(numero_expediente, tecnico_registra);
            res.status(201).json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    aprobar: async (req, res) => {
        try {
            const { id } = req.params;
            const usuario = req.user.id_usuario; 
            await service.aprobarExpediente(id, usuario);
    
            res.json({ message: "Expediente aprobado" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    rechazar: async (req, res) => {
        try {
            const { id } = req.params;
            const usuario = req.user.id_usuario;
            const { justificacion } = req.body;
    
            await service.rechazarExpediente(id, justificacion, usuario);
    
            res.json({ message: "Expediente rechazado" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    listar: async (req, res) => {
        try {
            const { estado, inicio, fin } = req.query;
            const data = await service.listarExpedientes(estado, inicio, fin);
            res.json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    obtenerUno: async (req, res) => {
        try {
            const { id } = req.params;
            const data = await service.obtenerExpediente(id);
            res.json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    obtener: async (req, res) => {
        try {
          const { id } = req.params;
          const data = await service.obtenerExpediente(id);
          res.json(data);
        } catch (err) {
          res.status(500).json({ error: err.message });
        }
      }
};