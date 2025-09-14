import { NavLink } from "react-router"
import styles from "./Footer.module.scss"

const navItems = [
    {
        to: "/contact",
        title: "Contact",
    },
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
    }
]
function Footer() {
    return (
        <div className={styles.footer}>
            <div className={styles.footerContent}>
                <div className={styles.footerLeft}>
                    <h1 className={styles.titleFooter}>React With Me</h1>
                    <p className={styles.textFooter}>
                        Empowering physicians with advance multi-modal to improve
                        treatment selection and patient outcomes
                    </p>
                    <div className={styles.footerSocial}>
                        <ul>
                            <li><i className="fa-brands fa-instagram"></i></li>
                            <li><i className="fa-brands fa-linkedin"></i></li>
                            <li><i className="fa-brands fa-telegram"></i></li>
                            <li><i className="fa-brands fa-facebook"></i></li>
                        </ul>
                    </div>
                    <button className={styles.buttonFooter}>
                        Back To Top
                    </button>
                </div>

                <div className={styles.footerRight}>
                    <div className={styles.footerSiteMap}>
                        <h2 className={styles.titleSiteMap}>SiteMap</h2>
                        <ul>
                            {navItems.map((item, idx) => (
                                <li key={idx} >
                                    <NavLink className={({ isActive }) => (
                                        isActive ? `${styles.footerItem} ${styles.active}` : `${styles.footerItem}`
                                    )}
                                        to={item.to}>{item.title}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className={styles.footerLegal}>
                        <h2 className={styles.titleLegal}>Legal</h2>
                        <ul>
                            <li >
                                <NavLink className={({ isActive }) => (
                                    isActive ? `${styles.footerItem} ${styles.active}` : `${styles.footerItem}`
                                )} to="/privacy">Privacy</NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className={styles.footerCopyRight}>
                <h2>Copyright © 2024, ataraxis.ai, All Right Reserved</h2>
            </div>
        </div>
    )
}

export default Footer