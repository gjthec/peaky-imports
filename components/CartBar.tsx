
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../CartContext';

interface CartBarProps {
  onOpenCart: () => void;
  isVisible: boolean;
}

const CartBar: React.FC<CartBarProps> = ({ onOpenCart, isVisible }) => {
  const { totalItems, totalPrice } = useCart();

  if (totalItems === 0) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-0 left-0 right-0 p-4 z-40 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/90 to-transparent"
        >
          <div className="w-full">
            <button
              onClick={onOpenCart}
              className="w-full bg-[#00FF00] text-black rounded-2xl p-5 flex items-center justify-between shadow-[0_10px_40px_rgba(0,255,0,0.25)] active:scale-[0.99] transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                  <span className="absolute -top-2 -right-2 bg-black text-[#00FF00] text-[11px] font-extrabold w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#00FF00]">
                    {totalItems}
                  </span>
                </div>
                <div className="text-left">
                  <span className="block text-[11px] uppercase font-bold opacity-70 tracking-wider">Ver Carrinho</span>
                  <span className="text-xl font-extrabold leading-none">
                    R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                 <span className="font-black uppercase text-sm tracking-widest">Finalizar Pedido</span>
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
              </div>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CartBar;
