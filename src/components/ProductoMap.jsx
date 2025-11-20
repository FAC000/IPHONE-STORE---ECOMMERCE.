import { ProductPlantilla } from "./ProductPlantilla";
import propTypes from 'prop-types';

export function ProductoMap({ productos }) {
    return (
        <>
            {
                productos.map(el => (
                    <ProductPlantilla
                        key={el.id}
                        producto={el}
                    />
                ))
            }
        </>
    )
}

ProductoMap.propTypes = {
    productos: propTypes.arrayOf(propTypes.shape({
        id: propTypes.number.isRequired,
        modelo: propTypes.string.isRequired,
        almacenamiento: propTypes.string,
        color: propTypes.arrayOf(propTypes.string),
        precio: propTypes.number,
        imagenes: propTypes.string,
    })).isRequired
    
};