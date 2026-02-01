
import React from 'react';
import { Product } from '../types';
import { useCart } from '../CartContext';

interface ProductCardProps {
  product: Product;
  onClick?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const { addToCart } = useCart();

  const handleCardClick = (e: React.MouseEvent) => {
    // Previne abertura se clicar no botão de adicionar
    if ((e.target as HTMLElement).closest('.add-button')) return;
    onClick && onClick(product);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="flex bg-[#1A1A1A] p-4 rounded-3xl gap-4 md:gap-5 items-start border border-white/5 hover:border-[#00FF00]/40 active:scale-[0.98] transition-all cursor-pointer group shadow-xl h-full"
    >
      {/* Container da Imagem */}
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 flex-shrink-0 bg-[#121212] rounded-2xl overflow-hidden p-2 flex items-center justify-center">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-1.5 left-1.5">
             <span className="bg-[#00FF00]/20 text-[#00FF00] text-[7px] md:text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-tighter border border-[#00FF00]/20 backdrop-blur-md">
                ORIGINAL
             </span>
        </div>
      </div>
      
      {/* Container do Texto com Altura Flexível Controlada */}
      <div className="flex-1 flex flex-col h-full min-h-[96px] sm:min-h-[112px] md:min-h-[128px]">
        <div className="flex-1">
          <h4 className="font-black text-white text-base sm:text-lg md:text-xl leading-tight uppercase italic group-hover:text-[#00FF00] transition-colors line-clamp-2 mb-1">
            {product.name}
          </h4>
          <p className="text-gray-500 text-[10px] md:text-xs line-clamp-2 font-medium leading-snug">
            {product.description}
          </p>
        </div>
        
        {/* Rodapé do Card - Sempre Alinhado na Base */}
        <div className="flex items-center justify-between mt-4">
          <div>
             <div className="text-[#00FF00] font-black text-lg sm:text-xl md:text-2xl tracking-tighter italic leading-none">
                R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
             </div>
             <p className="text-[9px] md:text-[10px] text-gray-600 uppercase font-black tracking-widest mt-1">
                {product.puffs}
             </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="add-button w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#00FF00] text-black rounded-xl md:rounded-2xl flex items-center justify-center transition-all active:scale-90 hover:shadow-[0_0_25px_rgba(0,255,0,0.4)] shadow-lg"
          >
            <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M12 4v16m8-8H4"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
