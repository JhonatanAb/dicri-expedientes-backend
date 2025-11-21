const { getConnection, sql } = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

module.exports = {

    register: async (nombre, email, password, rol) => {
        const hashed = await bcrypt.hash(password, 10);

        const pool = await getConnection();
        const result = await pool.request()
            .input("nombre", sql.VarChar, nombre)
            .input("email", sql.VarChar, email)
            .input("password_hash", sql.VarChar, hashed)
            .input("rol", sql.VarChar, rol)
            .query(`
    INSERT INTO Usuarios (nombre, email, password_hash, rol)
    OUTPUT inserted.id_usuario
    VALUES (@nombre, @email, @password_hash, @rol);
  `);

        return result.recordset[0];
    },

    login: async (email, password) => {
        const pool = await getConnection();

        const result = await pool.request()
            .input("email", sql.VarChar, email)
            .query(`SELECT * FROM Usuarios WHERE email = @email`);

        const user = result.recordset[0];

        if (!user) throw new Error("Usuario no encontrado");

        const match = await bcrypt.compare(password, user.password_hash);
        if (!match) throw new Error("Credenciales incorrectas");

        const token = jwt.sign(
            {
                id_usuario: user.id_usuario,
                email: user.email,
                rol: user.rol
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES }
        );

        return { token, user };
    }
};