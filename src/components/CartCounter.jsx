import { UseCounter } from "../hooks/UseCounter";



export const CartCounter = () => {

    const { count } = UseCounter()


    return (
        <div className="cart-counter">
            <button onClick={decrementar}>-</button>
            <span className="contador">{count}</span>
            <button onClick={incrementar}>+</button>
            <button onClick={reset}>Reset</button>
            <button className="botonAgregar" >
                Agregar al carrito
            </button>
        </div>
    );
};
