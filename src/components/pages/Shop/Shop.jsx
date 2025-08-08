import React, { useState } from 'react';
import productsData from '../../../data/productsData';
import ProductCard from '../../productCard/productCard'; // Yolunu özün düzəlt

function Shop() {
  const [filters, setFilters] = useState({
    availability: {
      inStock: false,
      outOfStock: false,
    },
    colors: {
      Black: false,
      Brown: false,
      Pink: false,
      Blue: false,
    },
    sortBy: 'all',
  });

  // Sort və filter funksiyaları (sənin əvvəllər verdiyin kimi)

  const sortedProducts = [...productsData].sort((a, b) => {
    switch (filters.sortBy) {
      case 'priceLowHigh':
        return a.price - b.price;
      case 'priceHighLow':
        return b.price - a.price;
      case 'alphaAZ':
        return a.title.localeCompare(b.title);
      case 'alphaZA':
        return b.title.localeCompare(a.title);
      default:
        return 0;
    }
  });

  const filteredProducts = sortedProducts.filter((p) => {
    const isInStock = !p.soldOut;
    const isOutOfStock = p.soldOut;
    const inStockChecked = filters.availability.inStock;
    const outOfStockChecked = filters.availability.outOfStock;

    const availabilityMatch =
      (!inStockChecked && !outOfStockChecked) ||
      (inStockChecked && isInStock) ||
      (outOfStockChecked && isOutOfStock);

    if (!availabilityMatch) return false;

    const activeColors = Object.entries(filters.colors)
      .filter(([_, val]) => val)
      .map(([key]) => key);

    if (activeColors.length > 0 && !activeColors.includes(p.color)) {
      return false;
    }

    return true;
  });

  // toggle funksiyaları elə sənin kodundakı kimi

  const toggleAvailability = (key) => {
    setFilters((prev) => ({
      ...prev,
      availability: {
        ...prev.availability,
        [key]: !prev.availability[key],
      },
    }));
  };

  const toggleColor = (key) => {
    setFilters((prev) => ({
      ...prev,
      colors: {
        ...prev.colors,
        [key]: !prev.colors[key],
      },
    }));
  };

  const changeSort = (sortKey) => {
    setFilters((prev) => ({
      ...prev,
      sortBy: sortKey,
    }));
  };

  return (
    <main className="mt-5 mb-8">
      {/* Breadcrumb */}
      <section className="p-[45px] bg-[#f6f6f6] mb-5">
        <div className="container">
          <nav className="text-[16px]">
            <a href="/" className="hover:underline">Home</a> /
            <a href="/shop" className="hover:underline ml-1">Products</a>
          </nav>
        </div>
      </section>

      <div className="container">
        {/* Sort bar */}
        <div className="w-full mb-6 flex justify-end">
          <div className="w-[220px]">
            <select
              className="w-full border border-gray-300 rounded px-3 py-2"
              value={filters.sortBy}
              onChange={(e) => changeSort(e.target.value)}
            >
              <option value="all">All</option>
              <option value="priceLowHigh">Price, Low to High</option>
              <option value="priceHighLow">Price, High to Low</option>
              <option value="alphaAZ">Alphabetically, A-Z</option>
              <option value="alphaZA">Alphabetically, Z-A</option>
            </select>
          </div>
        </div>

        <div className="flex gap-[30px] overflow-hidden">
          {/* Sidebar */}
          <aside className="w-64">
            {/* Availability */}
            <div className="mb-8">
              <h3 className="font-semibold mb-3">Availability</h3>
              <label className="flex items-center gap-2 cursor-pointer mb-2">
                <input
                  type="checkbox"
                  checked={filters.availability.inStock}
                  onChange={() => toggleAvailability('inStock')}
                  className="w-4 h-4"
                />
                <span>In Stock</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.availability.outOfStock}
                  onChange={() => toggleAvailability('outOfStock')}
                  className="w-4 h-4"
                />
                <span>Out of Stock</span>
              </label>
            </div>

            {/* Colors */}
            <div className="mb-8">
              <h3 className="font-semibold mb-3">Color</h3>
              <div className="flex flex-col gap-3 items-start">
                {Object.keys(filters.colors).map((color) => {
                  const count = productsData.filter((p) => p.color === color).length;
                  return (
                    <div
                      key={color}
                      onClick={() => toggleColor(color)}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <div
                        className={`w-6 h-6 rounded-full border-2 ${
                          filters.colors[color] ? 'ring-2 ring-black scale-110' : ''
                        }`}
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                      <span className="text-[14px]">{color} ({count})</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Product list */}
          <section className="flex-1 grid grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}

export default Shop;