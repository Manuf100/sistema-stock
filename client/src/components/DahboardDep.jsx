
import styles from "../styles/VendDash.module.css";
import AppSidebar from "./ui/sidebar";

function DashboardDep() {
    return (
        <div className={styles.container}>
            <AppSidebar />
            <div className={styles.espacio}></div>
            <main>
                <h1>Dashboard Depósito</h1>
            </main>
        </div>
    );
}

export default DashboardDep