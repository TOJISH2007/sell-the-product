
import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import { getUsers, saveUser, deleteUser } from '../../services/storage';

interface UserManagerProps {
  onRefresh: () => void;
}

const UserManager: React.FC<UserManagerProps> = ({ onRefresh }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<User>>({
    username: '',
    password: '',
    displayName: '',
    role: 'group'
  });

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.username || !formData.password || !formData.displayName) return;

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      username: formData.username,
      password: formData.password,
      displayName: formData.displayName,
      role: formData.role as 'admin' | 'group',
    };

    saveUser(newUser);
    setUsers(getUsers());
    setIsAdding(false);
    setFormData({ username: '', password: '', displayName: '', role: 'group' });
    onRefresh();
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this account? They will lose access immediately.')) {
      deleteUser(id);
      setUsers(getUsers());
      onRefresh();
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Access Management</h2>
          <p className="text-slate-400 text-sm">Create specific accounts for different sales teams or admins.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 transition flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          New Member
        </button>
      </div>

      {isAdding && (
        <div className="bg-slate-50 p-6 rounded-2xl mb-8 border border-slate-200 animate-in slide-in-from-top-4 duration-300">
          <form onSubmit={handleSave} className="space-y-4">
            <h3 className="font-bold text-slate-900">Create Access Account</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Display Name</label>
                <input 
                  placeholder="e.g. Morning Shift" 
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.displayName}
                  onChange={e => setFormData({...formData, displayName: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Username</label>
                <input 
                  placeholder="group_login" 
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.username}
                  onChange={e => setFormData({...formData, username: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Password</label>
                <input 
                  type="password"
                  placeholder="••••••••" 
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Role</label>
                <select 
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                  value={formData.role}
                  onChange={e => setFormData({...formData, role: e.target.value as any})}
                >
                  <option value="group">Sales Group</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                type="submit"
                className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100"
              >
                Create Account
              </button>
              <button 
                type="button"
                onClick={() => setIsAdding(false)}
                className="bg-white text-slate-500 px-6 py-2 rounded-xl text-sm font-bold border border-slate-200 hover:bg-slate-50 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-widest">
            <tr>
              <th className="py-4 px-4">Display Name</th>
              <th className="py-4 px-4">Username</th>
              <th className="py-4 px-4">Role</th>
              <th className="py-4 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-slate-50 transition group">
                <td className="py-4 px-4 font-bold text-slate-900">{user.displayName}</td>
                <td className="py-4 px-4 text-slate-500 font-mono text-sm">{user.username}</td>
                <td className="py-4 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${user.role === 'admin' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                    {user.role}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  {users.length > 1 && (
                    <button 
                      onClick={() => handleDelete(user.id)}
                      className="p-2 text-slate-300 hover:text-rose-600 transition"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManager;
