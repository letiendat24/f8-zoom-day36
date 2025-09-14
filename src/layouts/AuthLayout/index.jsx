import styles from "./AuthLayout.module.scss";
import { Outlet } from "react-router";
import AuthSidebar from "./components/AuthSidebar";
import Header from "../components/Header";

function AuthLayout() {
    return (
        <>
            <Header />
            <div className={styles.contentAuth}>
                <AuthSidebar />
                <Outlet />
            </div>
        </>
    )
}

export default AuthLayout;