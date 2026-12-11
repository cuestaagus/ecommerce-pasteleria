
import ItemCount from "./ItemCount";
import { useCart } from "../context/CartContext";

function ItemDetail({ product }) {
    const { addItem } = useCart();

    const handleAddToCart = (quantity) => {
        addItem(product, quantity);
    };

    return (
        <div className="item-detail">

            <div className="item-detail-image">
                <img src={product.img} alt={product.name} />
            </div>

            <div className="item-detail-info">

                <span className="item-category">
                    {product.category}
                </span>

                <h2>{product.name}</h2>

                <h3>€{product.price.toFixed(2)}</h3>

                <p className="item-description">
                    {product.description}
                </p>

                <p className="item-stock">
                    Disponibles: {product.stock} unidades
                </p>

                <ItemCount
                    stock={product.stock}
                    onAdd={handleAddToCart}
                />

            </div>

        </div>
    );
}

export default ItemDetail;
