
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { useCart } from '../CartContext';
import { motion } from 'framer-motion';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  // Garantir que o scroll volte ao topo instantaneamente
  useEffect(() => {
    const el = document.querySelector('.fixed.inset-0.z-\\[100\\]');
    if (el) el.scrollTo(0, 0);
  }, [product.id]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    onBack(); 
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white relative">
      {/* Botão de Fechar */}
      <button 
        onClick={(e) => {
          e.preventDefault();
          onBack();
        }}
        className="fixed top-6 right-6 z-[120] bg-white/10 backdrop-blur-3xl p-4 rounded-full border border-white/10 hover:bg-[#00FF00] hover:text-black transition-all group shadow-2xl active:scale-90"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-12 min-h-screen">
        {/* Lado Esquerdo: Imagem */}
        <div className="relative h-[55vh] lg:h-screen bg-[#121212] flex items-center justify-center p-6 lg:p-12">
          <motion.img 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent lg:hidden"></div>
        </div>

        {/* Lado Direito: Informações */}
        <div className="p-6 lg:p-20 flex flex-col justify-center bg-[#0B0B0B]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#00FF00] text-black text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest italic shadow-[0_5px_15px_rgba(0,255,0,0.2)]">Pronta Entrega</span>
                <span className="text-gray-600 font-black uppercase tracking-widest text-[9px]">Produto Verificado</span>
            </div>

            <h1 className="text-5xl lg:text-8xl font-black uppercase italic tracking-tighter leading-[0.85] mb-6">
              {product.name}
            </h1>

            <div className="flex flex-wrap gap-3 mb-8">
               <div className="bg-[#1A1A1A] border border-white/5 px-5 py-3 rounded-xl flex flex-col">
                  <span className="text-gray-600 text-[8px] font-black uppercase tracking-widest mb-0.5">Capacidade</span>
                  <span className="text-white font-black text-lg leading-none">{product.puffs}</span>
               </div>
               <div className="bg-[#1A1A1A] border border-white/5 px-5 py-3 rounded-xl flex flex-col">
                  <span className="text-gray-600 text-[8px] font-black uppercase tracking-widest mb-0.5">Teor</span>
                  <span className="text-white font-black text-lg leading-none">{product.nicotineWarning?.split(' ')[2] || '5%'}</span>
               </div>
            </div>

            <div className="mb-10">
              <h3 className="text-gray-600 font-black uppercase tracking-widest text-[10px] mb-3">Sobre o Sabor</h3>
              <p className="text-gray-400 text-lg lg:text-xl leading-relaxed font-medium">
                {product.description}
              </p>
            </div>

            <div className="bg-[#121212] p-6 lg:p-8 rounded-[35px] border border-white/5 mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div>
                        <span className="text-gray-600 font-black uppercase tracking-widest text-[9px] block mb-1">Preço Especial</span>
                        <div className="text-[#00FF00] text-5xl lg:text-6xl font-black italic tracking-tighter">
                            R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </div>
                    </div>

                    <div className="flex items-center bg-black/40 rounded-2xl p-1.5 border border-white/5 h-fit self-start sm:self-center">
                        <button 
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="w-12 h-12 flex items-center justify-center text-gray-500 hover:text-white transition-colors active:scale-75"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M20 12H4"></path></svg>
                        </button>
                        <span className="w-12 text-center text-2xl font-black italic">{quantity}</span>
                        <button 
                            onClick={() => setQuantity(quantity + 1)}
                            className="w-12 h-12 flex items-center justify-center text-[#00FF00] hover:scale-110 transition-all active:scale-75"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4"></path></svg>
                        </button>
                    </div>
                </div>
            </div>

            <button 
              onClick={handleAddToCart}
              className="w-full bg-[#00FF00] text-black py-7 rounded-[30px] text-2xl font-black uppercase tracking-tighter italic flex items-center justify-center gap-4 shadow-[0_20px_60px_rgba(0,255,0,0.25)] hover:scale-[1.02] active:scale-95 transition-all"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              Adicionar ao Carrinho
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
