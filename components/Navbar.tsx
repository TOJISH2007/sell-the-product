
import React from 'react';
import { ViewMode, AuthState } from '../types';

interface NavbarProps {
  view: ViewMode;
  setView: (view: ViewMode) => void;
  auth: AuthState;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ view, setView, auth, onLogout }) => {
  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => auth.isAdmin ? setView('admin_dashboard') : setView('public')}
        >
          <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">SellTheProduct</span>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {auth.user?.displayName || auth.user?.username}
          </div>

          <div className="flex items-center gap-4">
            {auth.isAdmin && (
              <>
                <button 
                  onClick={() => setView('admin_dashboard')}
                  className={`text-sm font-semibold transition ${view === 'admin_dashboard' ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  Dashboard
                </button>
                <button 
                  onClick={() => setView('public')}
                  className={`text-sm font-semibold transition ${view === 'public' ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  Terminal
                </button>
              </>
            )}
            
            <button 
              onClick={onLogout}
              className="bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 px-4 py-2 rounded-lg text-sm font-bold transition flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
