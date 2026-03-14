import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LogOut, Trash2, CheckCircle, Clock, User, Phone, Mail, MessageSquare, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Inquiry } from '../types';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const savedInquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
    setInquiries(savedInquiries);
    
    // Check if already logged in (session storage)
    if (sessionStorage.getItem('adminAuth') === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple hardcoded credentials as requested
    if (username === 'admin' && password === 'veena2026') {
      setIsLoggedIn(true);
      sessionStorage.setItem('adminAuth', 'true');
      setError('');
    } else {
      setError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('adminAuth');
  };

  const deleteInquiry = (id: string) => {
    const updated = inquiries.filter(i => i.id !== id);
    setInquiries(updated);
    localStorage.setItem('inquiries', JSON.stringify(updated));
  };

  const toggleStatus = (id: string) => {
    const updated = inquiries.map(i => {
      if (i.id === id) {
        return { ...i, status: i.status === 'new' ? 'contacted' : 'new' as any };
      }
      return i;
    });
    setInquiries(updated);
    localStorage.setItem('inquiries', JSON.stringify(updated));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-beige flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 md:p-12 rounded-[32px] shadow-2xl w-full max-w-md border border-sage-100"
        >
          <div className="text-center mb-10">
            <h1 className="text-3xl font-serif text-stone-900 mb-2">Admin Portal</h1>
            <p className="text-stone-500">Please sign in to manage inquiries</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-sage-500 outline-none transition-all"
                placeholder="admin"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-sage-500 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            {error && <p className="text-rose-500 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full bg-sage-800 text-white py-4 rounded-xl font-medium hover:bg-sage-900 transition-all shadow-lg"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link to="/" className="inline-flex items-center text-sm text-stone-500 hover:text-sage-600 transition-colors">
              <ArrowLeft size={16} className="mr-2" />
              Back to Website
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-serif text-stone-900">Inquiry Management</h1>
            <p className="text-stone-500 mt-2">Manage your coaching leads and contacts</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-2 text-stone-600 hover:text-rose-600 transition-colors font-medium"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>

        <div className="grid gap-6">
          {inquiries.length === 0 ? (
            <div className="bg-white p-12 rounded-[32px] text-center border border-dashed border-sage-200">
              <p className="text-stone-400 text-lg italic">No inquiries yet. They will appear here once someone fills the contact form.</p>
            </div>
          ) : (
            inquiries.map((inquiry) => (
              <motion.div
                key={inquiry.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-white p-6 md:p-8 rounded-[32px] shadow-sm border ${
                  inquiry.status === 'contacted' ? 'border-sage-100 opacity-75' : 'border-sage-200'
                } transition-all`}
              >
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        inquiry.status === 'contacted' ? 'bg-sage-100 text-sage-600' : 'bg-amber-100 text-amber-600'
                      }`}>
                        {inquiry.status}
                      </div>
                      <span className="text-xs text-stone-400 flex items-center">
                        <Clock size={14} className="mr-1" />
                        {new Date(inquiry.date).toLocaleDateString()} {new Date(inquiry.date).toLocaleTimeString()}
                      </span>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="flex items-center text-stone-700">
                        <User size={18} className="mr-3 text-sage-400" />
                        <span className="font-medium">{inquiry.name}</span>
                      </div>
                      <div className="flex items-center text-stone-700">
                        <Phone size={18} className="mr-3 text-sage-400" />
                        <span>{inquiry.phone}</span>
                      </div>
                      <div className="flex items-center text-stone-700">
                        <Mail size={18} className="mr-3 text-sage-400" />
                        <span className="truncate">{inquiry.email}</span>
                      </div>
                    </div>

                    <div className="bg-cream p-4 rounded-2xl flex items-start">
                      <MessageSquare size={18} className="mr-3 text-sage-400 mt-1 flex-shrink-0" />
                      <p className="text-stone-600 text-sm leading-relaxed italic">"{inquiry.message}"</p>
                    </div>
                  </div>

                  <div className="flex md:flex-col justify-end gap-3">
                    <button
                      onClick={() => toggleStatus(inquiry.id)}
                      className={`p-3 rounded-xl transition-all ${
                        inquiry.status === 'contacted' 
                          ? 'bg-sage-100 text-sage-600 hover:bg-sage-200' 
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }`}
                      title={inquiry.status === 'contacted' ? "Mark as New" : "Mark as Contacted"}
                    >
                      <CheckCircle size={20} />
                    </button>
                    <button
                      onClick={() => deleteInquiry(inquiry.id)}
                      className="p-3 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition-all"
                      title="Delete Inquiry"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
