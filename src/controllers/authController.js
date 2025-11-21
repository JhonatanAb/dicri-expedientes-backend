const authService = require("../services/authService");

module.exports = {

    register: async (req, res) => {
        try {
            const { nombre, email, password, rol } = req.body;
            const data = await authService.register(nombre, email, password, rol);
            res.status(201).json(data);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },

    login: async (req, res) => {
        try {
            const { email, password } = req.body;
            const data = await authService.login(email, password);
            res.json(data);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
};