import { useEffect, useState } from "react"
import { ProductoMap } from "./ProductoMap"


export function ProductContainer() {
    const [productos, setProductos] = useState([])
    useEffect(() => {

        fetch('../data/Productos.json')
            .then(Response => Response.json())
            .then(Lista => {
                setProductos(Lista)
            })

    }, [])



    return (
        <div className="productosContainer">
            <h1>Productos</h1>
            <div className="productoListContainer">
                <ProductoMap productos={productos} />
            </div>
        </div>
    )
}

