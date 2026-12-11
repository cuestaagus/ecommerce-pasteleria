
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../services/products";
import ItemList from "./ItemList";

function ItemListContainer() {
    const { id } = useParams();

    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            const category = id
                ? id.charAt(0).toUpperCase() + id.slice(1)
                : undefined;

            const products = await getProducts(category);
            setItems(products);
        };

        fetchProducts();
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

            <ItemList items={items} />
        </div>
    );
}

export default ItemListContainer;
