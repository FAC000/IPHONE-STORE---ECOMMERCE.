import { createContext, useContext, useState, useEffect } from "react";

const carritoContext = createContext()
export const useCarritoContext = () => useContext(carritoContext)


export function CarritoProvider({ children }) {

    const [carrito, setCarrito] = useState([])
    const [productos, setProductos] = useState([])


    useEffect(() => {
        fetch('/data/Productos.json')
            .then(res => res.json())
            .then(data => setProductos(data))
    }, [])


    const agregarAlCarrito = (id, cantidad) => {
        setCarrito(prevCarrito => {
            const enCarrito = prevCarrito.find(prod => prod.id === id)

            if (enCarrito) {
                return prevCarrito.map(prod => prod.id === id ?
                    { ...prod, quantity: prod.quantity + cantidad } : prod
                )
            } else {
                const nuevoProducto = productos.find(prod => prod.id === id)
                return [...prevCarrito, { ...nuevoProducto, quantity: cantidad }]
            }
        })
    }


    const cantidadProductos = () => {
        return carrito.reduce((acum, prod) => acum + prod.quantity, 0)
    }

    const precioTotal = () => {
        return carrito.reduce((acum, prod) => acum + prod.precio * prod.quantity, 0)
    }

    const incrementarCantidad = (id) => {
        setCarrito(prev =>
            prev.map(prod =>
                prod.id === id
                    ? { ...prod, quantity: prod.quantity + 1 }
                    : prod
            )
        );
    };

    const decrementarCantidad = (id) => {
        setCarrito(prev =>
            prev.map(prod =>
                prod.id === id && prod.quantity > 1
                    ? { ...prod, quantity: prod.quantity - 1 }
                    : prod
            )
        );
    };


    return (
        <carritoContext.Provider value={{ carrito, agregarAlCarrito, cantidadProductos, precioTotal, incrementarCantidad, decrementarCantidad }}>
            {children}
        </carritoContext.Provider>
    );
}