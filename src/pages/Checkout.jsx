
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import { Link } from "react-router-dom";

function Checkout() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [error, setError] = useState("");
    const [orderId, setOrderId] = useState("");
    const [loading, setLoading] = useState(false);

    const { cart, clear } = useCart();
    const { user } = useAuth();

    const total = cart.reduce(
        (acc, product) => acc + product.price * product.quantity,
        0
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const order = {
                buyer: {
                    name,
                    email: user.email,
                    phone,
                    address
                },
                items: cart,
                total,
                userId: user.uid,
                date: serverTimestamp()
            };

            const docRef = await addDoc(collection(db, "orders"), order);

            setOrderId(docRef.id);
            clear();

        } catch (error) {
            setError("No se pudo guardar la compra. Intentá nuevamente.");
            console.error("Error al crear el pedido:", error);
        } finally {
            setLoading(false);
        }
    };

    if (orderId) {
        return (
            <div className="checkout-message checkout-success">
                <span className="checkout-decoration">🍪</span>
                <h1>¡Gracias por tu compra!</h1>
                <p>Tu pedido se realizó correctamente.</p>
                <p className="order-number">Número de orden: {orderId}</p>
                <Link to="/" className="checkout-button">
                    Volver a la tienda
                </Link>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="checkout-message checkout-empty">
                <h1>Tu carrito está vacío</h1>
                <p>¡Hay muchas cosas ricas esperándote!</p>
                <Link to="/" className="checkout-button">
                    Volver a la tienda
                </Link>
            </div>
        );
    }

    return (
        <main className="checkout-page">
            <h1>Finalizar compra</h1>

            <div className="checkout-layout">

                <section className="checkout-summary">
                    <h2>Resumen de compra</h2>

                    {cart.map((product) => (
                        <div className="checkout-product" key={product.id}>
                            <span>
                                {product.name} <small>x {product.quantity}</small>
                            </span>
                            <strong>
                                €{(product.price * product.quantity).toFixed(2)}
                            </strong>
                        </div>
                    ))}

                    <div className="checkout-total">
                        <span>Total</span>
                        <strong>€{total.toFixed(2)}</strong>
                    </div>
                </section>

                <section className="checkout-form-section">
                    <h2>Datos de entrega</h2>

                    <form className="checkout-form" onSubmit={handleSubmit}>
                        <label>
                            Nombre y apellido
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </label>

                        <label>
                            Email
                            <input
                                type="email"
                                value={user.email}
                                readOnly
                            />
                        </label>

                        <label>
                            Teléfono
                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                        </label>

                        <label>
                            Dirección de entrega
                            <input
                                type="text"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                required
                            />
                        </label>

                        {error && <p className="checkout-error">{error}</p>}

                        <button
                            type="submit"
                            className="checkout-button"
                            disabled={loading}
                        >
                            {loading ? "Procesando compra..." : "Confirmar compra"}
                        </button>
                    </form>
                </section>

            </div>
        </main>
    );
}

export default Checkout;
