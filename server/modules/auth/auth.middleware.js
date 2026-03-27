import jwt from 'jsonwebtoken';

export const verificarToken = (req, res, next) =>{
    const authHeader= req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Corrección: Extraer el token

    if(!token){
        return res.status(403).json({message: "No se proporcionó un token"});
    }

    try{
        const decoded= jwt.verify(token, process.env.JWT_SECRET);
        req.user=decoded;
        next();
    }catch(error){
        return res.status(401).json({message: "Token inválido"});
    }
}

// Middlewares de control de acceso según Rol (id_tipo)
// Suponiendo: 1 = Admin, 2 = Vendedor, 3 = Depósito

export const esAdmin = (req, res, next) => {
    // Verificar que req.user exista (lo pone verificarToken) y que su idTipo sea 1
    if (!req.user || req.user.idTipo !== 1) {
        return res.status(403).json({ message: "Acceso denegado: Requiere privilegios de Administrador" });
    }
    next();
};

export const esVendedor = (req, res, next) => {
    if (!req.user || req.user.idTipo !== 2) {
        return res.status(403).json({ message: "Acceso denegado: Requiere privilegios de Vendedor" });
    }
    next();
};

export const esDeposito = (req, res, next) => {
    if (!req.user || req.user.idTipo !== 3) {
        return res.status(403).json({ message: "Acceso denegado: Requiere privilegios de Depósito" });
    }
    next();
};