import styles from "../styles/VendDash.module.css";
import AppSidebar from "./ui/sidebar";

function DashboardVend() {
    return (
        <div className={styles.container}>
            <AppSidebar />
            <div className={styles.espacio}></div>
            <main>
                <h1>Dashboard Vendedor</h1>
            </main>
        </div>
    );
}

export default DashboardVend