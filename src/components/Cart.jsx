import { Link } from "react-router-dom";
import { useCarritoContext } from "../context/CarritoContext";


export const Cart = () => {
  const { cantidadProductos } = useCarritoContext()
  return (
    <div className="cart-icon">
      <Link to={'/carrito'} className="cartLink">
      <i className="bi bi-cart"></i>
      <span>{cantidadProductos()}</span>
      </Link>
    </div>
  );
};
