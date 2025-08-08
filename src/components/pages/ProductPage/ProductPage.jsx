import React from 'react';
import { useParams } from 'react-router-dom';
import productsData from '../../../data/productsData';
import ProductFull from '../../productFull/ProductFull';

function ProductPage() {
  const { id } = useParams();
  const product = productsData.find((item) => item.id.toString() === id);

  if (!product) {
    return (
      <div className="container py-10 text-center text-xl">
        Product not found.
      </div>
    );
  }

  return (
    <div className="py-10">
      <ProductFull product={product} />
    </div>
  );
}

export default ProductPage;