import { getConnection } from './config/db.js';

async function listColumns() {
    try {
        const pool = await getConnection();
        const result1 = await pool.request().query(
            "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'Productos'"
        );
        console.log("Productos columns:", JSON.stringify(result1.recordset.map(r => r.COLUMN_NAME)));
        
        const result2 = await pool.request().query(
            "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'Categoria'"
        );
        console.log("Categoria columns:", JSON.stringify(result2.recordset.map(r => r.COLUMN_NAME)));
        
        process.exit(0);
    } catch (e) {
        console.error("Error:", e);
        process.exit(1);
    }
}

listColumns();
