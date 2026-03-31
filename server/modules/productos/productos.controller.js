import * as productoServices from './productos.services.js';

export const buscarProductoPorNombre= async (req, res)=>{
    try{
        const {nombre}=req.query;

        const productos= await productoServices.buscarProductoPorNombre(nombre);
        if(!productos || productos.length === 0){
            return res.status(404).json({message: "Producto no encontrado"});
        }

        res.json({
            message: "Productos encontrados",
            productos
        });
    } catch (error) {
        console.error("Error en buscarProductoPorNombre:", error);
        res.status(500).json({message: "Error interno del servidor", error: error.message});
    }
}

export const buscarProductoPorCodigo= async (req, res)=>{
    try{
        const {codigo}=req.query;

        const producto= await productoServices.buscarProductoPorCodigo(codigo);
        if(!producto){
            return res.status(404).json({message: "Producto no encontrado"});
        }

        res.json({
            message: "Producto encontrado",
            producto:{
                nombre: producto.nombre,
                codigo: producto.codigo,
                stock: producto.stock,
                precio: producto.precio,
                categoria: producto.categoria
            }
        });
    } catch (error) {
        console.error("Error en buscarProductoPorCodigo:", error);
        res.status(500).json({message: "Error interno del servidor", error: error.message});
    }
}