import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import './Curosel.css';

export function Curosel() {
  const autoplayOptions = {
    delay: 4000,
    stopOnInteraction: false,
    stopOnMouseEnter: false
  };

  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay(autoplayOptions)
  ]);

  const images = [
  
    'cyber.jpeg',
    'pawan.jpeg',
    'https://cdn.pixabay.com/photo/2024/11/10/12/33/woman-9187741_1280.jpg',

    
  ];

  return (
    <div className="embla" ref={emblaRef}>
      <div className="embla__container">
        {images.map((src, index) => (
          <div className="embla__slide" key={index}>
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              className="embla__slide__img"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Curosel;
