import PropTypes from "prop-types";


import { useCarritoContext } from "../context/CarritoContext";


export function DetailsPlantilla({ producto }) {
    const { agregarAlCarrito } = useCarritoContext()


    return (
        <div className="detalle-container">
            <div className="imagenes-grid">
                {producto.imagenes ? (
                    producto.imagenes.split(",").map((img, index) => {

                        const gridStyles = [
                            { gridColumn: 'span 1', gridRow: 'span 1' },
                            { gridColumn: 'span 2', gridRow: 'span 2' },
                            { gridColumn: 'span 1', gridRow: 'span 1' },
                        ];

                        const { gridColumn, gridRow } = gridStyles[index] || { gridColumn: 'span 1', gridRow: 'span 1' };

                        return (
                            <img
                                key={index}
                                src={`/${img}`}
                                alt={`${producto.modelo} - ${index + 1}`}
                                className="detalle-imagen thumbnail"
                                style={{
                                    gridColumn: gridColumn,
                                    gridRow: gridRow,
                                }}
                            />
                        );
                    })
                ) : (
                    <p>No hay imágenes disponibles</p>
                )}
            </div>

            <div className="detalle-info">
                <h2 className="detalle-titulo">{producto.modelo}</h2>
                <p className="detalle-texto"><strong>Almacenamiento:</strong> {producto.almacenamiento}</p>
                <p className="detalle-texto">
                    <strong>Color:</strong>
                    <div className="colores-container">
                        {producto.color?.map((color, index) => (
                            <span
                                key={index}
                                className="producto-color"
                                style={{ backgroundColor: color }}
                            ></span>
                        ))}
                    </div>
                </p>
                <p className="detalle-precio">${producto.precio}</p>

                <div className="botonContainer">

                    <button className="btnFinalizar" onClick={() => agregarAlCarrito(producto.id, 1)}>
                        ADD TO CART
                    </button>
                </div>
            </div>
        </div>
    );
};

DetailsPlantilla.propTypes = {
    producto: PropTypes.shape({
        modelo: PropTypes.string.isRequired,
        almacenamiento: PropTypes.string,
        color: PropTypes.arrayOf(PropTypes.string),
        precio: PropTypes.number,
        imagenes: PropTypes.string,
    }).isRequired,
};



