import express from 'express';
import cors from 'cors'; // ¡Importante para que React pueda consultar a Node!
import 'dotenv/config';
import { registerModules } from './register.js';
import { getConnection } from './config/db.js';

const app = express();

// Middlewares
app.use(cors()); // Permite peticiones desde el puerto de React (ej: 5173 o 3000)
app.use(express.json());

// Registro de tus módulos (Productos, Ventas, Depósito, Auth)
registerModules(app);

// Ruta base para probar que el backend vive
app.get('/api/health', (req, res) => {
    res.json({ status: "ok", message: "Servidor de Stock Operativo" });
});

// Manejo de errores 404 para la API
app.use((req, res) => {
    res.status(404).json({ error: "Endpoint no encontrado" });
});

const PORT = process.env.PORT || 3001; // Usamos 3001 para no chocar con React

// Conectamos a la base de datos y luego levantamos el servidor
getConnection().then(pool => {
    if (pool) {
        console.log("✅ Conexión a SQL Server exitosa");
    }
    app.listen(PORT, () => {
        console.log(`🚀 API de Stock corriendo en http://localhost:${PORT}`);
    });
});