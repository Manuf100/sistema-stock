import { Sidebar, Menu, MenuItem } from 'react-pro-sidebar';
import { Link, useLocation } from 'react-router-dom';
import { FaUserShield, FaShoppingCart, FaSignOutAlt, FaBarcode, FaBoxOpen, FaUsers, FaTags, FaClipboardList, FaArrowDown, FaPlus } from 'react-icons/fa';
import styles from "../../styles/sidebar.module.css";

const AppSidebar = () => {
    // Recuperamos el usuario del localStorage
    const user = JSON.parse(localStorage.getItem("user"));
    const rol = user?.idTipo; // 1: Admin, 2: Vendedor, 3: Depósito
    const location = useLocation();

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    // Estilos premium para los items del menú
    const menuItemStyles = {
        root: {
            fontSize: '14px',
            fontWeight: 500,
            color: '#94a3b8',
            fontFamily: "'Inter', sans-serif"
        },
        icon: {
            color: '#d08f04ff', // Color de acento vibrante (violeta)
            fontSize: '18px',
        },
        button: {
            '&:hover': {
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                color: '#ffffff',
            },
            [`&.active`]: {
                backgroundColor: 'rgba(139, 92, 246, 0.15)',
                color: '#ffffff',
                borderRight: '3px solid #d08f04ff',
            },
        },
    };

    return (
        <Sidebar
            backgroundColor="#0f172a"
            rootStyles={{ height: '100vh', borderRight: 'none' }}
            className={styles.sidebarWrapper}
        >
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div className={styles.brandContainer}>
                    <h5 className={styles.brandTitle}>Stock Manager</h5>
                    <span className={styles.userBadge}>
                        {user?.nombre || "Usuario"}
                    </span>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
                    <Menu menuItemStyles={menuItemStyles}>
                        {/* --- SOLO ADMIN (ID 1) --- */}
                        {rol === 1 && (
                            <>
                                <MenuItem
                                    active={location.pathname === '/movimientos'}
                                    icon={<FaClipboardList />}
                                    component={<Link to="/movimientos" />}>
                                    Movimientos
                                </MenuItem>
                                <MenuItem
                                    active={location.pathname === '/empleados'}
                                    icon={<FaUsers />}
                                    component={<Link to="/empleados" />}>
                                    Lista de Empleados
                                </MenuItem>
                                <MenuItem
                                    active={location.pathname === '/productos'}
                                    icon={<FaBoxOpen />}
                                    component={<Link to="/productos" />}>
                                    Lista de Productos
                                </MenuItem>
                                <MenuItem
                                    active={location.pathname === '/categorias'}
                                    icon={<FaTags />}
                                    component={<Link to="/categorias" />}>
                                    Lista de Categorías
                                </MenuItem>
                                <MenuItem
                                    active={location.pathname === '/roles'}
                                    icon={<FaUserShield />}
                                    component={<Link to="/roles" />}>
                                    Lista de Roles
                                </MenuItem>
                            </>
                        )}

                        {/* --- SOLO VENDEDOR (ID 2) --- */}
                        {(rol === 2) && (
                            <>
                                <MenuItem
                                    active={location.pathname === '/ventas'}
                                    icon={<FaShoppingCart />}
                                    component={<Link to="/ventas" />}>
                                    Ventas
                                </MenuItem>
                                <MenuItem
                                    active={location.pathname === '/consulta-producto-vendedor'}
                                    icon={<FaBarcode />}
                                    component={<Link to="/consulta-producto-vendedor" />}>
                                    Consultas
                                </MenuItem>
                            </>
                        )}

                        {/* --- SOLO DEPÓSITO (ID 3) --- */}
                        {(rol === 3) && (
                            <>
                                <MenuItem
                                    active={location.pathname === '/carga-stock'}
                                    icon={<FaPlus />}
                                    component={<Link to="/carga-stock" />}>
                                    Carga de Stock
                                </MenuItem>
                                <MenuItem
                                    active={location.pathname === '/consulta-productos'}
                                    icon={<FaBoxOpen />}
                                    component={<Link to="/consulta-productos" />}>
                                    Consulta de Productos
                                </MenuItem>
                                <MenuItem
                                    active={location.pathname === '/bajo-stock'}
                                    icon={<FaArrowDown />}
                                    component={<Link to="/bajo-stock" />}>
                                    Bajo Stock
                                </MenuItem>
                            </>
                        )}
                    </Menu>
                </div>

                <Menu menuItemStyles={{
                    ...menuItemStyles,
                    button: {
                        ...menuItemStyles.button,
                        '&:hover': { backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }
                    }
                }}>
                    <MenuItem
                        icon={<FaSignOutAlt style={{ color: '#ef4444' }} />}
                        onClick={handleLogout}
                        className={styles.logoutBtn}
                    >
                        Cerrar Sesión
                    </MenuItem>
                </Menu>
            </div>
        </Sidebar>
    );
};

export default AppSidebar;