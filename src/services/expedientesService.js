const { getConnection, sql } = require("../config/db");

module.exports = {
    crearExpediente: async (numero_expediente, tecnico_registra) => {
        const pool = await getConnection();
        const result = await pool.request()
            .input("numero_expediente", sql.VarChar, numero_expediente)
            .input("tecnico_registra", sql.Int, tecnico_registra)
            .execute("sp_crear_expediente");

        return result.recordset[0];
    },

    aprobarExpediente: async (id_expediente, usuario_coordinador) => {
        const pool = await getConnection();
        await pool.request()
            .input("id_expediente", sql.Int, id_expediente)
            .input("usuario_coordinador", sql.Int, usuario_coordinador)
            .execute("sp_aprobar_expediente");
    },

    rechazarExpediente: async (id, justificacion, usuario) => {
        const pool = await getConnection();
        await pool.request()
            .input("id_expediente", sql.Int, id)
            .input("justificacion", sql.VarChar, justificacion)
            .input("usuario_coordinador", sql.Int, usuario)
            .execute("sp_rechazar_expediente");
    },

    listarExpedientes: async (estado, inicio, fin) => {
        const pool = await getConnection();
        const result = await pool.request()
            .input("estado", sql.VarChar, estado)
            .input("fecha_inicio", sql.Date, inicio)
            .input("fecha_fin", sql.Date, fin)
            .execute("sp_listar_expedientes");

        return result.recordset;
    },

    obtenerExpediente: async (id_expediente) => {
        const pool = await getConnection();
        const result = await pool.request()
            .input("id_expediente", sql.Int, id_expediente)
            .execute("sp_obtener_expediente");
    
        return result.recordset[0];
    },

    obtenerExpediente: async (id) => {
        const pool = await getConnection();
        const result = await pool.request()
          .input("id_expediente", sql.Int, id)
          .execute("sp_obtener_expediente");
      
        return result.recordset[0];
      }
};