
import React, { useState } from 'react';
import { Product } from '../../types';
import { saveProducts, getProducts } from '../../services/storage';

interface ProductManagerProps {
  products: Product[];
  onRefresh: () => void;
}

const ProductManager: React.FC<ProductManagerProps> = ({ products, onRefresh }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    price: 0,
    stock: 0,
    category: '',
    image: 'https://picsum.photos/400/400'
  });

  const handleSave = () => {
    const currentProducts = getProducts();
    if (isAdding) {
      const newProduct: Product = {
        ...formData as Product,
        id: Math.random().toString(36).substr(2, 9),
      };
      saveProducts([...currentProducts, newProduct]);
    } else if (editingId) {
      const updatedProducts = currentProducts.map(p => 
        p.id === editingId ? { ...p, ...formData } : p
      );
      saveProducts(updatedProducts);
    }
    
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: '', price: 0, stock: 0, category: '', image: 'https://picsum.photos/400/400' });
    onRefresh();
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setFormData(product);
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const filtered = products.filter(p => p.id !== id);
      saveProducts(filtered);
      onRefresh();
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-900">Live Inventory</h2>
        {!isAdding && !editingId && (
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 transition flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
            Add Product
          </button>
        )}
      </div>

      {(isAdding || editingId) && (
        <div className="bg-slate-50 p-6 rounded-2xl mb-8 border border-slate-200">
          <h3 className="font-bold text-slate-900 mb-4">{isAdding ? 'New Product' : 'Edit Product'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              placeholder="Product Name" 
              className="px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
            <input 
              placeholder="Category" 
              className="px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value})}
            />
            <input 
              type="number"
              placeholder="Price" 
              className="px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.price}
              onChange={e => setFormData({...formData, price: parseFloat(e.target.value) || 0})}
            />
            <input 
              type="number"
              placeholder="Stock" 
              className="px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.stock}
              onChange={e => setFormData({...formData, stock: parseInt(e.target.value) || 0})}
            />
            <input 
              placeholder="Image URL" 
              className="px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 md:col-span-2"
              value={formData.image}
              onChange={e => setFormData({...formData, image: e.target.value})}
            />
          </div>
          <div className="flex gap-2 mt-6">
            <button 
              onClick={handleSave}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition"
            >
              Save Product
            </button>
            <button 
              onClick={() => {setIsAdding(false); setEditingId(null);}}
              className="bg-white text-slate-600 px-6 py-2.5 rounded-xl text-sm font-bold border border-slate-200 hover:bg-slate-100 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-widest">
            <tr>
              <th className="py-4 px-2">Image</th>
              <th className="py-4 px-4">Name</th>
              <th className="py-4 px-4">Category</th>
              <th className="py-4 px-4">Price</th>
              <th className="py-4 px-4">Stock</th>
              <th className="py-4 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-slate-50 transition group">
                <td className="py-4 px-2">
                  <img src={product.image} className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                </td>
                <td className="py-4 px-4 font-bold text-slate-900">{product.name}</td>
                <td className="py-4 px-4 text-slate-500 text-sm">{product.category}</td>
                <td className="py-4 px-4 font-mono font-medium text-indigo-600">${product.price.toFixed(2)}</td>
                <td className="py-4 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${product.stock < 10 ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-600'}`}>
                    {product.stock} left
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition">
                    <button 
                      onClick={() => startEdit(product)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductManager;
