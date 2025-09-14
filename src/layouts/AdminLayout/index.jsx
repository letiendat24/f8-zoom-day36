import { Outlet } from "react-router";
import AdminSidebar from "./components/AdminSidebar";
import styles from "./AdminLayout.module.scss"

function AdminLayout() {
    return (
        <>
            <div className={styles.content}>
                <AdminSidebar />
                <Outlet />
            </div>

        </>
    )
}
export default AdminLayout;