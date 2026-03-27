import styles from '../styles/login.module.css';
import stylesGeneral from '../styles/general.module.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/auth.service.js'; // Añadido: Importar la función

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const result = await login(email, password);

            if (result.token) {
                if (result.user.idTipo === 1) {
                    navigate("/dashboard");
                } else if (result.user.idTipo === 2) {
                    navigate("/dashboard-vend");
                } else if (result.user.idTipo === 3) {
                    navigate("/dashboard-dep");
                }
            } else {
                setError(result.message || "Error desconocido");
            }
        } catch (err) {
            setError("Error al conectar con el servidor.");
        }
    };

    return (
        <div className={styles.pageContainer}>
            <div className={styles.loginCard}>
                <div className={styles.titleWrapper}>
                    <h2 className={styles.title}>Iniciar Sesión</h2>
                    <p className={stylesGeneral.textSmall} style={{ marginTop: '8px' }}>
                        Ingresa a tu cuenta de stock
                    </p>
                </div>

                {error && (
                    <div style={{ color: '#d32f2f', backgroundColor: '#ffebee', padding: '10px', borderRadius: '8px', marginBottom: '15px', textAlign: 'center', fontSize: '1.2rem', fontWeight: '500' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className={stylesGeneral.formGroup}>
                        <label htmlFor='email' className={stylesGeneral.label}>Email</label>
                        <input
                            type='email'
                            id='email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={stylesGeneral.input}
                            placeholder="ej: correo@empresa.com"
                            required
                        />
                    </div>

                    <div className={stylesGeneral.formGroup} style={{ marginBottom: '2rem' }}>
                        <label htmlFor='password' className={stylesGeneral.label}>Contraseña</label>
                        <input
                            type='password'
                            id='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={stylesGeneral.input}
                            placeholder="Tu contraseña secreta"
                            required
                        />
                    </div>

                    <button type="submit" className={stylesGeneral.btnPrimary}>
                        Ingresar al Sistema
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login