
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function CartWidget() {
    const { totalItems } = useCart();

    return (
        <Link to="/cart" className="cart-widget">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{totalItems}</span>
        </Link>
    );
}

export default CartWidget;
