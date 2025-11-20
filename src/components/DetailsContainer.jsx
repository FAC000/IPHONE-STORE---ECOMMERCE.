import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { DetailsPlantilla } from "./DetailsPlantilla"



export function ProductDetailsContainer() {
    const [producto, setProducto] = useState([])
    const { pid } = useParams()

    useEffect(() => {
        fetch('../data/Productos.json')
            .then(Response => Response.json())
            .then(Lista => {
                const find = Lista.find(el => el.id == pid)
                if (find)
                    setProducto(find)
            })
        
    }, [pid])


    return (
        <div className="detailsContainer">
            <DetailsPlantilla producto = {producto}/>
        </div>
    )
}




