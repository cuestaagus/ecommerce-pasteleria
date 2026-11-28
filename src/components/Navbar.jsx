import { NavLink } from "react-router-dom";
import { categories } from "../mock/asyncMock";
import CartWidget from "./CartWidget";

function Navbar() {
    
    return (
        <nav>
            <h2>Miguita 🍪</h2>
            
            <ul>
                {categories.map((categoria) => (
                    <li key={categoria}>
                        <NavLink to={`/category/${categoria.toLowerCase()}`}>
                        {categoria}
                        </NavLink>
                    </li>
                ))}
            </ul>
            
            <CartWidget/>
        </nav>
    );
}

export default Navbar;
