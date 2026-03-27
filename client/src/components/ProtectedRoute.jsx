import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");

    // 1. Si no hay token o usuario en localStorage, bloqueamos y mandamos a Login
    if (!token || !userString) {
        return <Navigate to="/login" replace />;
    }

    try {
        const user = JSON.parse(userString);
        
        // 2. Si definimos roles permitidos para esta ruta y el usuario NO los tiene...
        // Nota: asumo Admin=1, Vendedor=2, Deposito=3 basado en el estándar general.
        if (allowedRoles && !allowedRoles.includes(user.idTipo)) {
            // Mandamos a una página por defecto o denegado (ej. /login o un dashboard genérico)
            return <Navigate to="/login" replace />; 
        }

        // 3. Usuario en regla -> mostrar la ruta secreta
        return children;
    } catch (e) {
        // En caso de que se corrompa el token en memoria
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        return <Navigate to="/login" replace />;
    }
};

export default ProtectedRoute;
