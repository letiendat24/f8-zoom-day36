import { NavLink } from "react-router";
import styles from "./AdminSidebar.module.scss";
function AdminSidebar() {
    return (
        <div className={styles.sidebar}>
            <ul>
                <li><NavLink to="/admin">Dashboard</NavLink></li>
                <li><NavLink to="users">Users</NavLink></li>
                <li><NavLink to="settings">Setings</NavLink></li>
            </ul>
        </div>
    )
}
export default AdminSidebar;