import { getConnection } from "../../config/db.js";
import sql from "mssql";

export const buscarProductoPorNombre = async (nombre) =>{
    const pool = await getConnection();
    const result = await pool.request()
        .input('nombre', sql.VarChar, nombre)
        .query(`SELECT p.nombre, p.id_producto as codigo, p.stock_actual as stock, p.precio, c.nombre_categoria as categoria FROM Productos p INNER JOIN Categoria c ON p.id_categoria = c.id_categoria WHERE p.nombre LIKE '%' + @nombre + '%'`);
    return result.recordset;
}

export const buscarProductoPorCodigo=async(codigo)=>{
    const pool = await getConnection();
    const result = await pool.request()
        .input('codigo', sql.VarChar, codigo)
        .query(`SELECT p.nombre, p.id_producto as codigo, p.stock_actual as stock, p.precio, c.nombre_categoria as categoria FROM Productos p INNER JOIN Categoria c ON p.id_categoria = c.id_categoria WHERE p.id_producto = @codigo`);
    return result.recordset[0];
}
