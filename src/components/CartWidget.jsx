import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function CartWidget () {
    const { totalItems } = useCart();

    return (
        <Link to="/cart">
            <div>
                <span>🛒</span>
                <span>{totalItems}</span>
            </div>
        </Link>
    );
}

export default CartWidget;