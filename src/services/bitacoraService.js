const { getConnection, sql } = require("../config/db");

module.exports = {

  obtenerBitacora: async (id_expediente) => {
    const pool = await getConnection();
    const result = await pool.request()
      .input("id_expediente", sql.Int, id_expediente)
      .execute("sp_bitacora_por_expediente");

    return result.recordset;
  },

    listarBitacoras: async () => {
      const pool = await getConnection();
      const result = await pool.request().execute("sp_listar_bitacoras");
      return result.recordset;
    }
};