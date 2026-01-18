
import React, { useState } from 'react';
import { Product, Sale } from '../../types';
import SalesHistory from './SalesHistory';
import ProductManager from './ProductManager';
import UserManager from './UserManager';

interface DashboardProps {
  products: Product[];
  sales: Sale[];
  onRefresh: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ products, sales, onRefresh }) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'sales' | 'team'>('inventory');

  const totalRevenue = sales.reduce((acc, sale) => acc + sale.totalPrice, 0);
  const totalItemsSold = sales.reduce((acc, sale) => acc + sale.quantity, 0);
  const lowStockCount = products.filter(p => p.stock < 10).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Admin Command Center</h1>
          <p className="text-slate-500">Live event tracking and terminal management.</p>
        </div>
        
        <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition ${activeTab === 'inventory' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Inventory
          </button>
          <button 
            onClick={() => setActiveTab('sales')}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition ${activeTab === 'sales' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Sales Reports
          </button>
          <button 
            onClick={() => setActiveTab('team')}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition ${activeTab === 'team' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Team Access
          </button>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Total Revenue</span>
          <div className="flex items-center justify-between mt-2">
            <h3 className="text-3xl font-black text-slate-900">${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
            <div className="bg-emerald-100 text-emerald-600 p-2 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Units Sold</span>
          <div className="flex items-center justify-between mt-2">
            <h3 className="text-3xl font-black text-slate-900">{totalItemsSold}</h3>
            <div className="bg-indigo-100 text-indigo-600 p-2 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Low Stock Alert</span>
          <div className="flex items-center justify-between mt-2">
            <h3 className="text-3xl font-black text-slate-900">{lowStockCount}</h3>
            <div className="bg-rose-100 text-rose-600 p-2 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        {activeTab === 'inventory' && <ProductManager products={products} onRefresh={onRefresh} />}
        {activeTab === 'sales' && <SalesHistory sales={sales} />}
        {activeTab === 'team' && <UserManager onRefresh={onRefresh} />}
      </div>
    </div>
  );
};

export default Dashboard;
