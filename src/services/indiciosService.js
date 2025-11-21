const { getConnection, sql } = require("../config/db");

module.exports = {

    crearIndicio: async (body) => {
        const pool = await getConnection();
        const result = await pool.request()
            .input("id_expediente", sql.Int, body.id_expediente)
            .input("descripcion", sql.VarChar, body.descripcion)
            .input("color", sql.VarChar, body.color)
            .input("tamano", sql.VarChar, body.tamano)
            .input("peso", sql.VarChar, body.peso)
            .input("ubicacion", sql.VarChar, body.ubicacion)
            .input("tecnico_registra", sql.Int, body.tecnico_registra)
            .execute("sp_crear_indicio");

        return result.recordset[0];
    },

    listarIndicios: async (id_expediente) => {
        const pool = await getConnection();
        const result = await pool.request()
            .input("id_expediente", sql.Int, id_expediente)
            .execute("sp_listar_indicios_por_expediente");

        return result.recordset;
    },

    eliminarIndicio: async (id_indicio) => {
        const pool = await getConnection();
        await pool.request()
            .input("id_indicio", sql.Int, id_indicio)
            .execute("sp_eliminar_indicio");
    }

}