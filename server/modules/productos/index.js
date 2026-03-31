import productosRoutes from './productos.routes.js';

export function mount(app) {
    app.use('/api/productos-vendedor', productosRoutes);
}