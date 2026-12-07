import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
    const { cart, removeItem, clear } = useCart();
    const total = cart.reduce(
        (acc, product) => acc + product.price * product.quantity,
        0
    );

    const handleCheckout = () => {
        alert("¡Gracias por tu compra! 🍪");
        clear();
    };

    if (cart.length === 0) {
        return (
            <div className="cart">
                <h2>Mi carrito</h2>
                <p>Tu carrito está vacio</p>
                <Link to="/">Volver a la tienda</Link>
            </div>
        );
    }

    return (
        <div className="cart">
            <h2>Mi carrito</h2>

            {cart.map((product) => (
                <div key={product.id} className="cart-item">
                    <h3>{product.name}</h3>
                    <p>Cantidad: {product.quantity}</p>
                    <p>Precio unitario: €{product.price.toFixed(2)}</p>
                    <p>Subtotal: €{(product.price * product.quantity).toFixed(2)}</p>
                    
                    <button onClick={() => removeItem(product.id)}>
                        Eliminar
                    </button>
                </div>
            ))}

            <div className="cart-total">
                <h3>Total: €{total.toFixed(2)}</h3>
            </div>
            <button onClick={clear}>
                Vaciar carrito
            </button>
            <button onClick={handleCheckout}>
                Finalizar compra
            </button>
        </div>
    );
}

export default Cart;