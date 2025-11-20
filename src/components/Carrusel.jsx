import Carousel from 'react-bootstrap/Carousel';

export function Carrusel() {
  return (
    <>
      <Carousel>
        <Carousel.Item>
          < img className='imgCarrusel' src="https://core.co.za/cdn/shop/files/desktop_product_Image_Core_site_d2a8fa3c-63eb-4ee1-bcda-273c9dc78a0c_2000x.png?v=1649319873" alt="" />
        </Carousel.Item>

        <Carousel.Item>
          < img className='imgCarrusel' src="https://media.gq-magazine.co.uk/photos/6500ae5a204368d508e6fdc5/16:9/w_2560%2Cc_limit/Apple-iPhone-15-Pro-lineup-hero-230912.jpg" alt="" />
        </Carousel.Item>

        <Carousel.Item>
          < img className='imgCarrusel' src="" alt="" />
        </Carousel.Item>
      </Carousel>
      <div className="moving-text-container">
        <p className="moving-text">Visítanos y descubre tu nuevo iPhone.</p>
      </div>
    </>
  );
}
