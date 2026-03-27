import { Link } from 'react-router-dom';
import stylesGeneral from '../styles/general.module.css';

function NotFound() {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: 'var(--bg-input)', padding: '20px' }}>
            <div className={stylesGeneral.card} style={{ textAlign: 'center', maxWidth: '500px', width: '100%' }}>
                <h1 style={{ fontSize: '6rem', color: 'var(--primary)', margin: 0, fontWeight: '700' }}>404</h1>
                <h2 className={stylesGeneral.title} style={{ fontSize: '2rem', marginBottom: '1rem', marginTop: '0' }}>
                    Página no encontrada
                </h2>
                <p className={stylesGeneral.textSmall} style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>
                    Lo sentimos, la ruta a la que intentas acceder no existe en el sistema o fue movida.
                </p>
                <Link to="/login" style={{ textDecoration: 'none' }}>
                    <button className={stylesGeneral.btnPrimary}>
                        Volver a Inicio
                    </button>
                </Link>
            </div>
        </div>
    );
}

export default NotFound;