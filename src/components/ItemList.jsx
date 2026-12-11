
import Item from "./Item";

function ItemList(props) {
    const products = props.items;

    return (
        <div className="product-list">
            {products.map((product) => (
                <Item key={product.id} product={product} />
            ))}
        </div>
    );
}

export default ItemList;
