
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../services/products";
import ItemList from "./ItemList";

function ItemListContainer() {
    const { id } = useParams();

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        const fetchProducts = async () => {
            setLoading(true);
            setError("");

            try {
                const category = id
                    ? id.charAt(0).toUpperCase() + id.slice(1)
                    : undefined;

                const products = await getProducts(category);

                if (active) {
                    setItems(products);
                }

            } catch (error) {
                console.error("Error al cargar los productos:", error);

                if (active) {
                    setError("No se pudieron cargar los productos. Intentá nuevamente.");
                }

            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchProducts();

        return () => {
            active = false;
        };

    }, [id]);

    return (
        <div>
            {!id ? (
                <section className="home-intro">
                    <p className="home-intro-label">MIGUITA</p>

                    <h1>Algo rico está por pasar.</h1>

                    <p className="home-intro-description">
                        Te invitamos a disfrutar de algo dulce, en cualquier momento del día.
                    </p>
                </section>
            ) : (
                <h1 className="category-heading">
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                </h1>
            )}

            {loading ? (
                <p className="catalog-message">Cargando productos...</p>
            ) : error ? (
                <p className="catalog-message catalog-error">{error}</p>
            ) : (
                <ItemList items={items} />
            )}
        </div>
    );
}

export default ItemListContainer;
