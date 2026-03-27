import { getConnection } from '../../config/db.js';
import sql from 'mssql';

export const buscarUsuarioPorEmail = async (email)=>{
    const pool = await getConnection();
    const result = await pool.request()
        .input('email', sql.VarChar, email)
        .query(`SELECT * FROM Usuario WHERE email = @email`)
    return result.recordset[0];
};