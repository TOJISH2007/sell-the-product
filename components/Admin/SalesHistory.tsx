
import React from 'react';
import { Sale } from '../../types';

interface SalesHistoryProps {
  sales: Sale[];
}

const SalesHistory: React.FC<SalesHistoryProps> = ({ sales }) => {
  const exportToCSV = () => {
    const headers = ['Sale ID', 'Product', 'Quantity', 'Price/Unit', 'Total', 'Recorded By', 'Timestamp'];
    const rows = sales.map(s => [
      s.id,
      s.productName,
      s.quantity,
      s.pricePerUnit,
      s.totalPrice,
      s.soldBy || 'N/A',
      new Date(s.timestamp).toLocaleString()
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `sales_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Sales Transactions</h2>
          <p className="text-slate-400 text-sm">Real-time log of all terminal sales.</p>
        </div>
        <button 
          onClick={exportToCSV}
          disabled={sales.length === 0}
          className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-emerald-700 transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-widest">
            <tr>
              <th className="py-4 px-4">Date & Time</th>
              <th className="py-4 px-4">Product</th>
              <th className="py-4 px-4">Qty</th>
              <th className="py-4 px-4">Total</th>
              <th className="py-4 px-4">Recorded By</th>
              <th className="py-4 px-4">Transaction ID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {sales.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-slate-400">No sales recorded yet.</td>
              </tr>
            ) : (
              [...sales].reverse().map(sale => (
                <tr key={sale.id} className="hover:bg-slate-50 transition">
                  <td className="py-4 px-4 text-xs text-slate-500">
                    {new Date(sale.timestamp).toLocaleString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </td>
                  <td className="py-4 px-4 font-bold text-slate-900 leading-tight">
                    {sale.productName}
                    <div className="text-[10px] text-slate-400 font-normal">${sale.pricePerUnit.toFixed(2)} / unit</div>
                  </td>
                  <td className="py-4 px-4 font-medium text-slate-700">{sale.quantity}</td>
                  <td className="py-4 px-4 font-bold text-emerald-600 font-mono text-sm">${sale.totalPrice.toFixed(2)}</td>
                  <td className="py-4 px-4">
                    <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded text-slate-600">
                      {sale.soldBy || 'Unknown'}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-[10px] font-mono text-slate-300 uppercase">{sale.id}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesHistory;
