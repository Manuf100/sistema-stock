// Importamos el index de cada carpeta de módulo
//import * as productosModule from './modules/productos/index.js';
import * as authModule from './modules/auth/auth.index.js';

export function registerModules(app) {
  console.log('--- Cargando Módulos ---');
  
  //productosModule.mount(app);
  authModule.mount(app);
  
  console.log('--- Registro Completo ---');
}