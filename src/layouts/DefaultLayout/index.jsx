import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "./components/Footer";


function DefaultLayout() {
    return (
        <>
            <Header />
            <div className="container">
               <Outlet />
            </div>
            <Footer />
        </>
    )
}

export default DefaultLayout;