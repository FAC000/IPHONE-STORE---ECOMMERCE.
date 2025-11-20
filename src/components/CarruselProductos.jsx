import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

export const ProductosSlider = () => {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        fetch('../data/Productos.json')
            .then((response) => response.json())
            .then((data) => setProductos(data))
            .catch((error) => console.error('Error cargando los productos:', error));
    }, []);

    return (


        <div className="productos-slider relative">
            <div className='ultimosIngresos'>
                <h1>Ultimos ingresos</h1>
            <hr />
            </div>

            <Swiper
                modules={[Navigation]}
                navigation={{
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                }}
                spaceBetween={20}
                slidesPerView={1}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 4 },
                }}
            >
                <div className="swiper-button-prev"></div>
                <div className="swiper-button-next"></div>

                {productos.map((producto) => (
                    <SwiperSlide key={producto.id}>
                        <div className="producto">
                            <div className="producto-imagen">
                                <img
                                    src={producto.imagenes.split(',')[0]}
                                    alt={producto.modelo}
                                />
                            </div>
                            <div className="producto-info">
                                <h3>{producto.modelo}</h3>
                                <p><strong>Almacenamiento:</strong> {producto.almacenamiento}</p>
                                <p><strong>Color:</strong>
                                    <div className="colores-container">
                                        {producto.color.map((color, index) => (
                                            <span
                                                key={index}
                                                className="producto-color"
                                                style={{ backgroundColor: color }}
                                            ></span>
                                        ))}
                                    </div>
                                </p>
                                <p><strong>Precio:</strong> ${producto.precio}</p>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};
