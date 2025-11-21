const service = require("../services/indiciosService");

module.exports = {

    crear: async (req, res) => {
        try {
            const body = { ...req.body };
            body.tecnico_registra = req.user.id_usuario;
    
            const data = await service.crearIndicio(body);
            res.status(201).json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    listarPorExpediente: async (req, res) => {
        try {
            const { id_expediente } = req.params;
            const data = await service.listarIndicios(id_expediente);
            res.json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    eliminar: async (req, res) => {
        try {
            const { id_indicio } = req.params;
            await service.eliminarIndicio(id_indicio);
            res.json({ message: "Indicio eliminado" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

}