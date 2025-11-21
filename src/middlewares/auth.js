const jwt = require("jsonwebtoken");

module.exports = {

    verifyToken: (req, res, next) => {
        const authHeader = req.headers["authorization"];
        if (!authHeader) return res.status(401).json({ error: "Token faltante" });

        const token = authHeader.split(" ")[1];
        if (!token) return res.status(401).json({ error: "Token inválido" });

        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) return res.status(403).json({ error: "Token no válido" });

            req.user = decoded; // contiene id_usuario, email, rol
            next();
        });
    },

    verifyRole: (role) => {
        return (req, res, next) => {
            console.log("Usuario actual:", req.user);
            if (req.user.rol !== role) {
                return res.status(403).json({ error: "No autorizado" });
            }
            next();
        };
    }
};