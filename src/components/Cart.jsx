
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
    const { cart, removeItem, clear } = useCart();

    const total = cart.reduce(
        (acc, product) => acc + product.price * product.quantity,
        0
    );

    if (cart.length === 0) {
        return (
            <div className="cart cart-empty">
                <h2>Mi carrito</h2>
                <p>Tu carrito está vacío.</p>
                <Link to="/" className="cart-continue">
                    Volver a la tienda
                </Link>
            </div>
        );
    }

    return (
        <div className="cart">
            <h2>Mi carrito</h2>

            <div className="cart-products">
                {cart.map((product) => (
                    <div key={product.id} className="cart-item">
                        <div className="cart-item-info">
                            <h3>{product.name}</h3>
                            <p>Cantidad: {product.quantity}</p>
                            <p>Precio unitario: €{product.price.toFixed(2)}</p>
                        </div>

                        <div className="cart-item-actions">
                            <strong>
                                €{(product.price * product.quantity).toFixed(2)}
                            </strong>

                            <button
                                className="cart-remove"
                                onClick={() => removeItem(product.id)}
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="cart-summary">
                <h3>Total: €{total.toFixed(2)}</h3>

                <div className="cart-buttons">
                    <button className="cart-clear" onClick={clear}>
                        Vaciar carrito
                    </button>

                    <Link to="/checkout" className="cart-checkout">
                        Finalizar compra
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Cart;
