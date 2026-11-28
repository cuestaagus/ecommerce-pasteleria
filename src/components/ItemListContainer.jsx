import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../mock/asyncMock";
import ItemList from "./ItemList";

function ItemListContainer(props) {
    const { id } = useParams();

    const [items, setItems] = useState([]);
    
    useEffect(() => {
        const fetchProducts = async () => {
            const products = await getProducts();

            if (id) {
                const filteredProducts = products.filter(
                    (product) => product.category.toLowerCase() === id
                );

                setItems(filteredProducts);
            } else {
                setItems(products);
        }
    };

        fetchProducts();
    }, [id]);

    return (
        <div>
            <h1>{props.greeting}</h1>
            <ItemList items={items} />
        </div>
    );
}

export default ItemListContainer;

