import * as authService from './auth.services.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const login= async(req,res)=>{
    try {
        const {email, password} = req.body;

        const usuario = await authService.buscarUsuarioPorEmail(email);
        if(!usuario){
            return res.status(401).json({message: "Usuario no encontrado"});
        }

        const esValido= await bcrypt.compare(password, usuario.contrasena);
        if(!esValido){
            return res.status(401).json({message: "Contraseña incorrecta"});
        }

        const token = jwt.sign(
            {
                id: usuario.id_usuario,
                idTipo: usuario.id_tipo
            },
            process.env.JWT_SECRET, {expiresIn: '8h'}
        );

        res.json({
            message: "Login exitoso",
            token: token,
            user:{
                nombre: usuario.nombre_apellido,
                email: usuario.email,
                idTipo: usuario.id_tipo
            }
        });
        
    } catch (error) {
        res.status(500).json({message: "Error interno del servidor"});
    }
}