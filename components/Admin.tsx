
import React, { useState } from 'react';
import { addProduct, addCategory } from '../services/db';
import { Category } from '../types';

interface AdminProps {
  onBack: () => void;
  categories: Category[];
}

const Admin: React.FC<AdminProps> = ({ onBack, categories }) => {
  const [activeTab, setActiveTab] = useState<'product' | 'category'>('product');
  
  // Product Form State
  const [productData, setProductData] = useState({
    name: '',
    categoryId: '',
    price: '',
    puffs: '',
    nicotineWarning: 'Contém Nicotina 5%',
    image: '',
    description: ''
  });

  // Category Form State
  const [categoryData, setCategoryData] = useState({
    name: '',
    subtitle: ''
  });

  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productData.categoryId && categories.length > 0) {
      productData.categoryId = categories[0].id;
    }
    
    setIsSaving(true);
    try {
      await addProduct({
        ...productData,
        price: parseFloat(productData.price)
      });
      setShowSuccess(true);
      setProductData({
        name: '',
        categoryId: categories[0]?.id || '',
        price: '',
        puffs: '',
        nicotineWarning: 'Contém Nicotina 5%',
        image: '',
        description: ''
      });
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert("Erro ao salvar produto.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await addCategory(categoryData);
      setShowSuccess(true);
      setCategoryData({ name: '', subtitle: '' });
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert("Erro ao salvar categoria.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="pb-10 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <button onClick={onBack} className="text-[#00FF00] flex items-center gap-3 hover:opacity-70 transition-opacity">
           <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
           <span className="font-black uppercase tracking-widest text-sm">Voltar à Loja</span>
        </button>
        <h2 className="text-3xl font-black uppercase italic tracking-tighter">Painel Firebase</h2>
        <div className="w-20"></div>
      </div>

      <div className="bg-[#121212] p-2 rounded-3xl border border-[#222] flex mb-12">
        <button 
          onClick={() => setActiveTab('product')}
          className={`flex-1 py-5 rounded-2xl text-sm font-black uppercase tracking-widest transition-all ${activeTab === 'product' ? 'bg-[#00FF00] text-black shadow-xl' : 'text-gray-500'}`}
        >
          Cadastrar Produto
        </button>
        <button 
          onClick={() => setActiveTab('category')}
          className={`flex-1 py-5 rounded-2xl text-sm font-black uppercase tracking-widest transition-all ${activeTab === 'category' ? 'bg-[#00FF00] text-black shadow-xl' : 'text-gray-500'}`}
        >
          Cadastrar Categoria
        </button>
      </div>

      {activeTab === 'product' ? (
        <form onSubmit={handleProductSubmit} className="space-y-8">
          <div className="bg-[#1A1A1A] p-10 rounded-[40px] border border-[#222] grid grid-cols-1 md:grid-cols-2 gap-8 shadow-2xl">
            <div className="md:col-span-2">
              <label className="block text-xs font-black text-gray-500 uppercase mb-3 ml-2 tracking-widest">Nome do Produto</label>
              <input
                type="text"
                value={productData.name}
                onChange={(e) => setProductData({...productData, name: e.target.value})}
                placeholder="Ex: IGNITE V50 - BANANA ICE"
                className="w-full bg-[#0B0B0B] border border-[#222] rounded-2xl py-5 px-6 text-white focus:outline-none focus:border-[#00FF00] transition-all text-lg"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-black text-gray-500 uppercase mb-3 ml-2 tracking-widest">Categoria</label>
              <select
                value={productData.categoryId}
                onChange={(e) => setProductData({...productData, categoryId: e.target.value})}
                className="w-full bg-[#0B0B0B] border border-[#222] rounded-2xl py-5 px-6 text-white focus:outline-none focus:border-[#00FF00] appearance-none cursor-pointer"
                required
              >
                <option value="">Selecione...</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase mb-3 ml-2 tracking-widest">Preço (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  value={productData.price}
                  onChange={(e) => setProductData({...productData, price: e.target.value})}
                  placeholder="189.90"
                  className="w-full bg-[#0B0B0B] border border-[#222] rounded-2xl py-5 px-6 text-white focus:outline-none focus:border-[#00FF00]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase mb-3 ml-2 tracking-widest">Puffs</label>
                <input
                  type="text"
                  value={productData.puffs}
                  onChange={(e) => setProductData({...productData, puffs: e.target.value})}
                  placeholder="40.000 Puffs"
                  className="w-full bg-[#0B0B0B] border border-[#222] rounded-2xl py-5 px-6 text-white focus:outline-none focus:border-[#00FF00]"
                  required
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-black text-gray-500 uppercase mb-3 ml-2 tracking-widest">URL da Imagem</label>
              <input
                type="url"
                value={productData.image}
                onChange={(e) => setProductData({...productData, image: e.target.value})}
                placeholder="https://suaimagem.com/foto.jpg"
                className="w-full bg-[#0B0B0B] border border-[#222] rounded-2xl py-5 px-6 text-white focus:outline-none focus:border-[#00FF00]"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-black text-gray-500 uppercase mb-3 ml-2 tracking-widest">Descrição / Sabores</label>
              <textarea
                value={productData.description}
                onChange={(e) => setProductData({...productData, description: e.target.value})}
                placeholder="Detalhes que convencem o cliente..."
                rows={4}
                className="w-full bg-[#0B0B0B] border border-[#222] rounded-2xl py-5 px-6 text-white focus:outline-none focus:border-[#00FF00] resize-none"
                required
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="w-full bg-[#00FF00] text-black font-black py-6 rounded-[30px] text-2xl flex items-center justify-center gap-4 shadow-[0_20px_50px_rgba(0,255,0,0.3)] disabled:opacity-50 active:scale-95 transition-all uppercase tracking-tighter"
          >
            {isSaving ? <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div> : (
              <>
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4"></path></svg>
                <span>Confirmar Cadastro</span>
              </>
            )}
          </button>
        </form>
      ) : (
        <form onSubmit={handleCategorySubmit} className="space-y-8 max-w-2xl mx-auto">
          <div className="bg-[#1A1A1A] p-10 rounded-[40px] border border-[#222] space-y-8 shadow-2xl">
            <div>
              <label className="block text-xs font-black text-gray-500 uppercase mb-3 ml-2 tracking-widest">Título da Categoria</label>
              <input
                type="text"
                value={categoryData.name}
                onChange={(e) => setCategoryData({...categoryData, name: e.target.value})}
                placeholder="Ex: IGNITE V40"
                className="w-full bg-[#0B0B0B] border border-[#222] rounded-2xl py-5 px-6 text-white focus:outline-none focus:border-[#00FF00]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-black text-gray-500 uppercase mb-3 ml-2 tracking-widest">Subtítulo (Opcional)</label>
              <input
                type="text"
                value={categoryData.subtitle}
                onChange={(e) => setCategoryData({...categoryData, subtitle: e.target.value})}
                placeholder="Ex: 4.000 Puffs"
                className="w-full bg-[#0B0B0B] border border-[#222] rounded-2xl py-5 px-6 text-white focus:outline-none focus:border-[#00FF00]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="w-full bg-[#00FF00] text-black font-black py-6 rounded-[30px] text-2xl flex items-center justify-center gap-4 shadow-[0_20px_50px_rgba(0,255,0,0.3)] disabled:opacity-50 active:scale-95 transition-all uppercase tracking-tighter"
          >
            {isSaving ? <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div> : (
              <>
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4"></path></svg>
                <span>Criar Categoria</span>
              </>
            )}
          </button>
        </form>
      )}

      {showSuccess && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#00FF00] text-black px-12 py-5 rounded-full text-xl font-black z-50 animate-bounce shadow-[0_10px_40px_rgba(0,255,0,0.4)] uppercase tracking-tighter italic">
          Salvo com sucesso!
        </div>
      )}
    </div>
  );
};

export default Admin;
