import styles from "../styles/VendDash.module.css";
import styles2 from "../styles/consultaVend.module.css";
import AppSidebar from "./ui/sidebar";
import { useState } from "react";

function ConsultaVend() {
    const [nombre, setNombre] = useState("");
    const [codigo, setCodigo] = useState("");
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);
    const [listaResultados, setListaResultados] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleBuscar = async () => {
        setLoading(true);
        setError(null);
        setProductoSeleccionado(null);
        setListaResultados([]);

        try {
            let url = "";
            let esBusquedaPorNombre = false;

            if (codigo) {
                url = `http://localhost:3001/api/productos-vendedor/buscar-por-codigo?codigo=${codigo}`;
            } else if (nombre) {
                url = `http://localhost:3001/api/productos-vendedor/buscar-por-nombre?nombre=${nombre}`;
                esBusquedaPorNombre = true;
            } else {
                setLoading(false);
                return;
            }

            const response = await fetch(url);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Error al buscar el producto");
            }
            if (esBusquedaPorNombre) {
                setListaResultados(data.productos);
                if (data.productos.length === 1) {
                    setProductoSeleccionado(data.productos[0]);
                }
            } else {
                setProductoSeleccionado(data.producto);
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className={styles.container}>
            <AppSidebar />
            <div className={styles.espacio}></div>
            <main>
                <h1 className={styles2.pageTitle}>Consulta Productos</h1>
                
                <div className={styles2.searchSection}>
                    <p className={styles2.searchHeader}>Buscar producto por código de barras o nombre</p>
                    <div className={styles2.inputGroup}>
                        <input 
                            type="text" 
                            className={styles2.inputField}
                            placeholder="Ingresar nombre del producto" 
                            value={nombre} 
                            onChange={(e) => { setNombre(e.target.value); setCodigo("") }} 
                        />
                        <input 
                            type="number" 
                            className={styles2.inputField}
                            placeholder="Ingresar código de barra" 
                            value={codigo} 
                            onChange={(e) => { setCodigo(e.target.value); setNombre("") }} 
                        />
                        <button 
                            className={styles2.searchButton}
                            onClick={handleBuscar} 
                            disabled={(!nombre && !codigo) || loading}
                        >
                            {loading ? "Buscando..." : "Buscar"}
                        </button>
                    </div>
                    {error && <p className={styles2.errorMessage}>{error}</p>}
                </div>

                {(listaResultados.length > 1 || productoSeleccionado) && (
                    <div className={styles2.resultsContainer}>
                        {listaResultados.length > 1 && !productoSeleccionado && (
                            <div>
                                <h3 className={styles2.productTitle}>Selecciona un producto:</h3>
                                <ul className={styles2.listResults}>
                                    {listaResultados.map((prod) => (
                                        <li key={prod.codigo} className={styles2.listItem}>
                                            <button className={styles2.listButton} onClick={() => setProductoSeleccionado(prod)}>
                                                <span>{prod.nombre}</span>
                                                <span className={styles2.priceTag}>${prod.precio}</span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {productoSeleccionado && (
                            <div className={styles2.productCard}>
                                <h3 className={styles2.productTitle}>Detalles del Producto</h3>
                                <div className={styles2.detailRow}>
                                    <span className={styles2.detailLabel}>Nombre:</span>
                                    <span className={styles2.detailValue}>{productoSeleccionado.nombre}</span>
                                </div>
                                <div className={styles2.detailRow}>
                                    <span className={styles2.detailLabel}>Código:</span>
                                    <span className={styles2.detailValue}>{productoSeleccionado.codigo}</span>
                                </div>
                                <div className={styles2.detailRow}>
                                    <span className={styles2.detailLabel}>Categoría:</span>
                                    <span className={styles2.detailValue}>{productoSeleccionado.categoria}</span>
                                </div>
                                <div className={styles2.detailRow}>
                                    <span className={styles2.detailLabel}>Precio:</span>
                                    <span className={styles2.priceTag}>${productoSeleccionado.precio}</span>
                                </div>
                                <div className={styles2.detailRow}>
                                    <span className={styles2.detailLabel}>Stock:</span>
                                    <span className={styles2.stockTag}>{productoSeleccionado.stock} unidades</span>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}

export default ConsultaVend