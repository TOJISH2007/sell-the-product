
import React, { useState, useEffect, useCallback } from 'react';
import { Product, Sale, AuthState, ViewMode, User } from './types';
import { getProducts, processSale, getSales } from './services/storage';
import Navbar from './components/Navbar';
import ProductGrid from './components/ProductGrid';
import UserLogin from './components/Login/UserLogin';
import AdminDashboard from './components/Admin/Dashboard';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>('login_gate');
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [auth, setAuth] = useState<AuthState>({ 
    isAuthenticated: false, 
    isAdmin: false, 
    isGroup: false, 
    user: null 
  });
  const [notification, setNotification] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  const refreshData = useCallback(() => {
    setProducts(getProducts());
    setSales(getSales());
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const handleSell = (productId: string, quantity: number) => {
    if (!auth.user) return;
    const result = processSale(productId, quantity, auth.user.displayName || auth.user.username);
    if (result.success) {
      setNotification({ message: result.message, type: 'success' });
      refreshData();
    } else {
      setNotification({ message: result.message, type: 'error' });
    }
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = (user: User) => {
    setAuth({ 
      isAuthenticated: true, 
      isAdmin: user.role === 'admin', 
      isGroup: user.role === 'group', 
      user 
    });
    
    if (user.role === 'admin') {
      setView('admin_dashboard');
    } else {
      setView('public');
    }
  };

  const handleLogout = () => {
    setAuth({ isAuthenticated: false, isAdmin: false, isGroup: false, user: null });
    setView('login_gate');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {auth.isAuthenticated && (
        <Navbar 
          view={view} 
          setView={setView} 
          auth={auth} 
          onLogout={handleLogout} 
        />
      )}

      {notification && (
        <div className={`fixed top-20 right-4 z-50 p-4 rounded-lg shadow-xl text-white font-medium animate-bounce ${notification.type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'}`}>
          {notification.message}
        </div>
      )}

      <main className={`flex-grow container mx-auto px-4 py-8 ${!auth.isAuthenticated ? 'flex items-center justify-center' : ''}`}>
        {view === 'login_gate' && (
          <div className="max-w-md w-full">
            <UserLogin onLogin={handleLogin} />
          </div>
        )}

        {auth.isAuthenticated && view === 'public' && (
          <div className="space-y-8">
            <header className="text-center max-w-2xl mx-auto space-y-4">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Event Sales</h1>
              <p className="text-lg text-slate-600">Active Session: <span className="text-indigo-600 font-bold">{auth.user?.displayName}</span></p>
            </header>
            <ProductGrid products={products} onSell={handleSell} />
          </div>
        )}

        {auth.isAuthenticated && view === 'admin_dashboard' && auth.isAdmin && (
          <AdminDashboard 
            products={products} 
            sales={sales} 
            onRefresh={refreshData} 
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Sell the Product. Secure Event Portal.</p>
      </footer>
    </div>
  );
};

export default App;
