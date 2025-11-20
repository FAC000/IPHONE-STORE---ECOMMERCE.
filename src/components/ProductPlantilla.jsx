import { Link } from "react-router-dom"
import PropTypes from 'prop-types';

export function ProductPlantilla({ producto }) {


    return (
        <div className="preview-container">
            <Link to={`/category/${producto.id}`}>
                <img
                    src={producto.imagenes.split(',')[0]}
                    alt={producto.modelo}
                    className="preview-image"
                />
                <h3 className="preview-title">{producto.modelo}</h3>
                <p className="preview-details">
                    {producto.almacenamiento}
                </p>

                {/* 🔵 bolitas de colores */}
                <div className="color-dots">
                    {producto.color && producto.color.map((color, index) => (
                        <span
                            key={index}
                            className="color-dot"
                            style={{ backgroundColor: color }}
                            title={color}
                        ></span>
                    ))}
                </div>

                <p className="preview-price">${producto.precio}</p>
            </Link>
        </div>
    )
}

ProductPlantilla.propTypes = {
    producto: PropTypes.shape({
        id: PropTypes.number.isRequired,
        modelo: PropTypes.string.isRequired,
        almacenamiento: PropTypes.string,
        color: PropTypes.arrayOf(PropTypes.string), // ejemplo: ["#FF0000", "#00FF00"]
        precio: PropTypes.number,
        imagenes: PropTypes.string,
    }).isRequired,
};
