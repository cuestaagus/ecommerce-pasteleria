import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function MainLayaout () {
    return (
        <div>
            <Navbar />
            <Outlet />
        </div>
    );
}

export default MainLayaout;