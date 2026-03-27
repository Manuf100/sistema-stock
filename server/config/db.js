import sql from 'mssql';
import 'dotenv/config';

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    port: parseInt(process.env.DB_PORT),
    options: {
        encrypt: false, // Si usas Azure o Docker, déjalo en true
        trustServerCertificate: true // Para desarrollo local es necesario
    }
};

export async function getConnection() {
    try {
        const pool = await sql.connect(dbConfig);
        return pool;
    } catch (error) {
        console.error("Error de conexión a SQL Server: ", error);
    }
}

export { sql };