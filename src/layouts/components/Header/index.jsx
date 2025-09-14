import { NavLink } from "react-router";
import styles from "./Header.module.scss";
import logo from "../../../assets/logo.png";
const navItems = [
    {
        to: "/",
        title: "Home",
    }, 
    {
        to: "/about",
        title: "About",
    },
    {
        to: "/posts",
        title: "Posts",
    }, 
    {
        to: "/login",
        title: "Login",
    }, 
    {
        to: "/admin",
        title: "Admin",
    }
]

function Header() {
    return (
        <nav className= {styles.header}>
            <div className={styles.logo}>
                <NavLink className={styles.logoButton}><img src={logo} alt=""  className={styles.logo}/></NavLink>
            </div>
            <ul>
                {navItems.map((item, idx) => (
                    <li key={idx}>
                        <NavLink className={({isActive}) => (
                            isActive ? styles.active : ""
                        )} to={item.to}>
                            {item.title}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Header;