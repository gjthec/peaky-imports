
import React, { useState, useEffect, useMemo } from 'react';
import { CartProvider } from './CartContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MainMenu from './components/MainMenu';
import CartBar from './components/CartBar';
import Checkout from './components/Checkout';
import Login from './components/Login';
import Admin from './components/Admin';
import ProductDetail from './components/ProductDetail';
import { View, Product, Category } from './types';
import { AnimatePresence, motion } from 'framer-motion';
import { subscribeProducts, subscribeCategories } from './services/db';

const App: React.FC = () => {
  const [view, setView] = useState<View>('menu');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // Produto selecionado derivado da lista.
  const selectedProduct = useMemo(() => 
    products.find(p => p.id === selectedProductId) || null
  , [products, selectedProductId]);

  useEffect(() => {
    const unsubProducts = subscribeProducts((data) => {
      setProducts(data);
      setIsLoading(false);
    });
    
    const unsubCategories = subscribeCategories((data) => {
      setCategories(data);
    });

    const handleHashChange = () => {
      const fullHash = window.location.hash;
      // Remove o prefixo #/ ou #
      const route = fullHash.replace(/^#\/?/, '');
      
      // Verifica se a rota contém 'product' (suporta product/ ou product-detail/)
      if (route.includes('product')) {
        const parts = route.split('/');
        const id = parts[parts.length - 1]; // Pega a última parte (o ID)
        if (id && id !== selectedProductId) {
          setSelectedProductId(id);
        }
      } else {
        setSelectedProductId(null);
        if (route === 'admin') setView('admin');
        else if (route === 'login') setView('login');
        else if (route === 'checkout') setView('checkout');
        else if (route === 'orders') setView('orders');
        else setView('menu');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); 

    return () => {
      unsubProducts();
      unsubCategories();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [selectedProductId]);

  const navigate = (newView: View, product?: Product) => {
    setIsSidebarOpen(false);
    
    if (product) {
      // Resposta visual imediata setando o ID antes do hash propagar
      setSelectedProductId(product.id);
      window.location.hash = `#/product/${product.id}`;
    } else {
      setSelectedProductId(null);
      window.location.hash = `#/${newView}`;
      if (newView !== 'product-detail') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const renderMainContent = () => {
    switch (view) {
      case 'menu':
        return <MainMenu 
          isLoading={isLoading} 
          products={products} 
          categories={categories} 
          onProductClick={(p) => navigate('product-detail', p)} 
        />;
      case 'checkout':
        return <Checkout onBack={() => navigate('menu')} onComplete={() => navigate('orders')} />;
      case 'login':
        return <Login onLogin={() => navigate('menu')} />;
      case 'admin':
        return <Admin onBack={() => navigate('menu')} categories={categories} />;
      case 'orders':
        return (
          <div className="p-8 text-center flex flex-col items-center justify-center min-h-[60vh]">
             <div className="w-24 h-24 bg-[#00FF00]/10 rounded-full flex items-center justify-center mb-6 border-2 border-[#00FF00]/20">
                <svg className="w-12 h-12 text-[#00FF00]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
             </div>
             <h2 className="text-4xl font-black mb-4 uppercase italic text-white">Pedido Recebido!</h2>
             <p className="text-gray-400 mb-8 text-xl">Em breve entraremos em contato via WhatsApp.</p>
             <button 
                onClick={() => navigate('menu')}
                className="bg-[#00FF00] text-black px-12 py-4 rounded-2xl font-black text-xl hover:scale-105 transition-transform"
             >
                Voltar para Loja
             </button>
          </div>
        );
      default:
        return <MainMenu isLoading={isLoading} products={products} categories={categories} onProductClick={(p) => navigate('product-detail', p)} />;
    }
  };

  return (
    <CartProvider>
      <div className={`min-h-screen pb-24 relative bg-[#0B0B0B] overflow-x-hidden ${selectedProduct ? 'overflow-hidden h-screen' : ''}`}>
        <Header 
          onOpenMenu={() => setIsSidebarOpen(true)} 
          isStoreClosed={false} 
          onLogoClick={() => navigate('menu')}
        />
        
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
          onNavigate={(v) => navigate(v)}
          currentView={view}
        />

        <main className="w-full pt-24 px-4 md:px-12 lg:px-24 xl:px-32 max-w-[1920px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1 }}
              className="w-full"
            >
              {renderMainContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        <AnimatePresence>
          {selectedProduct && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 35, stiffness: 450 }}
              className="fixed inset-0 z-[100] bg-[#0B0B0B] overflow-y-auto"
            >
              <ProductDetail 
                product={selectedProduct} 
                onBack={() => navigate('menu')} 
              />
            </motion.div>
          )}
        </AnimatePresence>

        <CartBar onOpenCart={() => navigate('checkout')} isVisible={!selectedProductId && view === 'menu'} />
      </div>
    </CartProvider>
  );
};

export default App;
