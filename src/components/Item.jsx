
import { Link } from "react-router-dom";

function Item(props) {
    return (
        <Link to={`/item/${props.product.id}`} className="product-card">

            <div className="product-card-image">
                <img
                    src={props.product.img}
                    alt={props.product.name}
                />
            </div>

            <div className="product-card-info">
                <h3>{props.product.name}</h3>

                <p>{props.product.description}</p>

                <span className="product-price">
                    €{props.product.price}
                </span>
            </div>

        </Link>
    );
}

export default Item;
