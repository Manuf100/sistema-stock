import styles from "../styles/VendDash.module.css";
import AppSidebar from "./ui/sidebar";

function Dashboard() {
    return (
        <div className={styles.container}>
            <AppSidebar />
            <div className={styles.espacio}></div>
            <main>
                <h1>Dashboard Admin</h1>
            </main>
        </div>
    );
}

export default Dashboard;