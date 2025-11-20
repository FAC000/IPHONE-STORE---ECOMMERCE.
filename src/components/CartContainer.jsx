import { useCarritoContext } from "../context/CarritoContext"



export function CartContainer() {
    const { carrito, precioTotal, agregarAlCarrito, incrementarCantidad, decrementarCantidad } = useCarritoContext()


    return (
        <div className="cartContainer">

            {carrito.map(prod => (
                <div className="cartItem" key={prod.id}>


                    <div className="cartItemImg">
                        <img src={`/${prod.imagenes.split(',')[0]}`} alt={prod.modelo} />
                    </div>


                    <div className="cartItemInfo">
                        <h2 className="itemTitle">{prod.modelo}</h2>
                        <p className="itemPrice">Precio: ${prod.precio}</p>
                        <p className="itemQuantity">Cantidad: {prod.quantity}</p>
                        <p className="itemSubtotal">
                            Subtotal: ${prod.precio * prod.quantity}
                        </p>
                    </div>


                    <div className="cartItemCounter">
                        <button
                            className="qtyButton"
                            onClick={() => decrementarCantidad(prod.id)}
                        >
                            -
                        </button>

                        <span>{prod.quantity}</span>

                        <button
                            className="qtyButton"
                            onClick={() => incrementarCantidad(prod.id)}
                        >
                            +
                        </button>
                    </div>


                </div>
            ))}


            <div className="totalContainer">
                    <h2>Total del carrito</h2>
                    <p className="totalPrice">${precioTotal()}</p>
                <button className="buyButton"> Finalizar Compra</button>
            </div>

        </div>
    )
}
