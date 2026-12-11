
import { NavLink, Link } from "react-router-dom";
import CartWidget from "./CartWidget";
import { useAuth } from "../context/AuthContext";

const categories = ["Tortas", "Cookies", "Alfajores", "Budines"];

function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="navbar">

            <Link to="/" className="navbar-brand">
                Miguita<span> 🍪</span>
            </Link>

            <ul className="navbar-categories">
                {categories.map((categoria) => (
                    <li key={categoria}>
                        <NavLink
                            to={`/category/${categoria.toLowerCase()}`}
                            className={({ isActive }) =>
                                isActive ? "navbar-link active" : "navbar-link"
                            }
                        >
                            {categoria}
                        </NavLink>
                    </li>
                ))}
            </ul>

            <div className="navbar-actions">
                {user ? (
                    <div className="navbar-account">
                        <span className="navbar-user">
                            {user.email}
                        </span>
                        
                        <button onClick={logout}>
                            Cerrar sesión
                        </button>
                    </div>
                ) : (
                    <div className="navbar-account">
                        <NavLink to="/login" className="navbar-link">
                            Iniciar sesión
                        </NavLink>
                        <NavLink to="/register" className="navbar-register">
                            Registrarse
                        </NavLink>
                    </div>
                )}

                <CartWidget />
            </div>

        </nav>
    );
}

export default Navbar;
