import { Link } from "react-router-dom";

function Item(props) {
    return (
        <Link to={`/item/${props.product.id}`} className="product-card">
            <h3>{props.product.name}</h3>
            <p>{props.product.description}</p>
            <p>Precio: €{props.product.price}</p>
            <img 
                src={props.product.img} 
                alt={props.product.name} 
            />
        </Link>
    );
}

export default Item;
