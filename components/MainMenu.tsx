
import React, { useState } from 'react';
import SearchBar from './SearchBar';
import CategoryAccordion from './CategoryAccordion';
import ProductCard from './ProductCard';
import SkeletonCard from './SkeletonCard';
import { Product, Category } from '../types';

interface MainMenuProps {
  isLoading: boolean;
  products: Product[];
  categories: Category[];
  onProductClick: (product: Product) => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ isLoading, products, categories, onProductClick }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-12 w-full px-4 md:px-0">
      <div className="max-w-4xl mx-auto mb-16">
        <SearchBar onSearch={setSearchQuery} />
      </div>

      {isLoading ? (
        <div className="space-y-12">
          {[1, 2, 3].map(i => (
             <div key={i} className="mb-8 w-full">
                <div className="h-20 bg-[#1A1A1A] rounded-3xl mb-6"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-6">
                    <SkeletonCard />
                    <SkeletonCard />
                    <SkeletonCard />
                    <SkeletonCard />
                </div>
             </div>
          ))}
        </div>
      ) : (
        <div className="space-y-12">
          {categories.map(category => {
            const categoryProducts = filteredProducts.filter(p => p.categoryId === category.id);
            if (categoryProducts.length === 0) return null;

            return (
              <CategoryAccordion key={category.id} category={category}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 p-4 items-stretch">
                  {categoryProducts.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onClick={onProductClick}
                    />
                  ))}
                </div>
              </CategoryAccordion>
            );
          })}
          
          {filteredProducts.length === 0 && products.length > 0 && (
            <div className="text-center py-32">
               <div className="text-gray-600 text-6xl mb-6 opacity-20">🔍</div>
               <p className="text-gray-500 text-2xl font-black uppercase tracking-tighter">
                  Nenhum produto para "{searchQuery}"
               </p>
            </div>
          )}

          {products.length === 0 && !isLoading && (
            <div className="text-center py-32">
               <p className="text-gray-500 text-2xl font-black uppercase tracking-tighter italic">
                  A loja está sendo abastecida. Volte em breve!
               </p>
               <p className="text-gray-700 text-sm mt-4 uppercase font-bold tracking-widest">
                  (Dica: Use /admin no final da URL para cadastrar produtos)
               </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MainMenu;
