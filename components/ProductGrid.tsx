
import React, { useState } from 'react';
import { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  onSell: (productId: string, quantity: number) => void;
}

const ProductCard: React.FC<{ product: Product; onSell: (qty: number) => void }> = ({ product, onSell }) => {
  const [qty, setQty] = useState(1);
  const isOutOfStock = product.stock <= 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col group transition-all hover:shadow-md">
      <div className="relative h-64 overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-white text-slate-900 px-4 py-2 rounded-full font-bold uppercase tracking-widest text-sm">Sold Out</span>
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur px-2.5 py-1 rounded-md text-xs font-bold text-slate-600 shadow-sm uppercase tracking-wider">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-slate-900 leading-tight">{product.name}</h3>
          <span className="text-indigo-600 font-extrabold text-xl">${product.price.toFixed(2)}</span>
        </div>
        
        <p className="text-slate-500 text-sm mb-6">
          {isOutOfStock ? 'No items remaining' : `${product.stock} units available in stock.`}
        </p>

        <div className="mt-auto flex items-center gap-3">
          <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden h-11">
            <button 
              onClick={() => setQty(Math.max(1, qty - 1))}
              disabled={isOutOfStock}
              className="px-3 bg-slate-50 hover:bg-slate-100 disabled:opacity-50 text-slate-600 transition"
            >
              -
            </button>
            <input 
              type="number" 
              value={qty} 
              onChange={(e) => setQty(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
              disabled={isOutOfStock}
              className="w-12 text-center font-semibold text-slate-900 bg-white focus:outline-none"
            />
            <button 
              onClick={() => setQty(Math.min(product.stock, qty + 1))}
              disabled={isOutOfStock}
              className="px-3 bg-slate-50 hover:bg-slate-100 disabled:opacity-50 text-slate-600 transition"
            >
              +
            </button>
          </div>

          <button 
            onClick={() => onSell(qty)}
            disabled={isOutOfStock}
            className={`flex-grow h-11 px-6 rounded-lg font-bold text-sm uppercase tracking-wider transition shadow-sm ${
              isOutOfStock 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
            }`}
          >
            Sell Now
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductGrid: React.FC<ProductGridProps> = ({ products, onSell }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
        <p className="text-slate-400">No products available at the moment.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onSell={(qty) => onSell(product.id, qty)} />
      ))}
    </div>
  );
};

export default ProductGrid;
