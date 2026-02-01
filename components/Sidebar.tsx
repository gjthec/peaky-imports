
import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { View } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: View) => void;
  currentView: View;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNavigate, currentView }) => {
  const menuItems: { id: View; label: string; icon: string }[] = [
    { id: 'menu', label: 'Cardápio', icon: 'M4 6h16M4 12h16M4 18h16' },
    { id: 'checkout', label: 'Carrinho', icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z' },
    { id: 'orders', label: 'Meus Pedidos', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
    { id: 'account', label: 'Minha Conta', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    { id: 'reviews', label: 'Avaliações', icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-[300px] bg-[#121212] z-[70] p-8 border-l border-[#222] flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter">Menu</h2>
              <button onClick={onClose} className="text-gray-400 p-2 hover:text-[#00FF00]">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            <nav className="space-y-4 flex-1 overflow-y-auto pr-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-5 p-5 rounded-2xl transition-all ${
                    currentView === item.id ? 'bg-[#00FF00] text-black shadow-[0_10px_30px_rgba(0,255,0,0.2)] scale-105' : 'text-gray-400 hover:bg-[#1A1A1A] hover:text-white'
                  }`}
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path>
                  </svg>
                  <span className="font-black uppercase text-sm tracking-widest">{item.label}</span>
                </button>
              ))}
              
              <a
                href="https://wa.me/5500000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center gap-5 p-5 rounded-2xl text-gray-400 hover:bg-[#1A1A1A] hover:text-[#00FF00] transition-all mt-4 border-t border-[#222]/50 pt-8"
              >
                <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.025 3.14l-.669 2.443 2.5-.656c.828.452 1.835.803 2.912.803 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zM15.441 14.545c-.21.593-1.026 1.09-1.42 1.139-.371.045-.858.058-1.396-.134-.338-.119-.764-.287-1.334-.537-2.427-1.066-4.001-3.535-4.122-3.696-.121-.161-1.026-1.365-1.026-2.604s.647-1.848.877-2.091c.23-.242.497-.303.663-.303s.331.001.474.007c.152.006.357-.058.558.425.204.491.698 1.699.76 1.82.06.121.101.261.02.424-.081.163-.121.262-.243.403-.12.141-.253.315-.361.423-.119.119-.243.25-.104.488.139.238.618 1.02 1.328 1.652.915.815 1.687 1.068 1.926 1.187.239.119.378.101.518-.058.141-.159.601-.701.761-.939.16-.239.32-.201.539-.121.22.08.621.292 1.38.665.759.374 1.119.555 1.258.795.14.24.14 1.391-.07 1.984z"/></svg>
                <span className="font-black uppercase text-sm tracking-widest">Atendimento</span>
              </a>
            </nav>

            <div className="mt-auto pt-8 border-t border-[#222] text-center">
              <p className="text-[10px] text-gray-700 font-black uppercase tracking-widest">Peaky Imports &copy; 2024</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
