import { NavLink } from "react-router";
import styles from "./AuthSidebar.module.scss";
const navItems = [
    {
        to: "/login",
        title: "Login",
    },
    {
        to: "/register",
        title: "Register",
    },
    {
        to: "/forgot",
        title: "Forgot password",
    }
]
function AuthSidebar() {
    return (
        <div className={styles.sidebar}>
            <ul>
                {navItems.map((item, idx) => (
                    <li key={idx}>
                        <NavLink className={({ isActive }) => (
                            isActive ? `${styles.item} ${styles.active}` : `${styles.item}`
                        )}
                            to={item.to}>
                            {item.title}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default AuthSidebar;