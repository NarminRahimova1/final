import React from 'react';
import fila from '../../assets/images/fila.webp';
import ritter from '../../assets/images/ritter-sport.webp';
import nike from '../../assets/images/nike.webp';
import adidas from '../../assets/images/adidas.webp';
import newholland from '../../assets/images/new-holland.webp';
import puma from '../../assets/images/puma.webp';

const brandsData = [
  { img: fila, alt: 'Fila' },
  { img: ritter, alt: 'Ritter Sport' },
  { img: nike, alt: 'Nike' },
  { img: adidas, alt: 'Adidas' },
  { img: newholland, alt: 'New Holland' },
  { img: puma, alt: 'Puma' }
];

function Brands() {
  return (
    <div className="flex justify-around items-center my-9 border-y border-gray-300 py-8 flex-wrap gap-4">
      {brandsData.map(({ img, alt }, index) => (
        <img
          key={index}
          src={img}
          alt={alt}
          className="w-[90px] object-contain"
        />
      ))}
    </div>
  );
}

export default Brands;