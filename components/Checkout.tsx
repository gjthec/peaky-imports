
import React, { useState } from 'react';
import { useCart } from '../CartContext';
import AddressForm from './AddressForm';
import { Address } from '../types';

interface CheckoutProps {
  onBack: () => void;
  onComplete: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onBack, onComplete }) => {
  const { items, updateQuantity, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState<Address | null>(null);

  const handleFinish = () => {
    // In a real app, send data to WhatsApp or API
    clearCart();
    onComplete();
  };

  const handleAddressSave = (newAddress: Address) => {
    setAddress(newAddress);
    setStep(3); // Go to payment
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
         <p className="text-gray-500 mb-6">Seu carrinho está vazio.</p>
         <button onClick={onBack} className="bg-[#1A1A1A] px-6 py-3 rounded-xl border border-[#222]">Explorar Cardápio</button>
      </div>
    );
  }

  return (
    <div className="pb-10 w-full">
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="text-[#00FF00] flex items-center gap-2 hover:opacity-80 transition-opacity">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
           <span className="font-bold uppercase tracking-wider text-sm">Voltar</span>
        </button>
        <h2 className="text-2xl font-black uppercase tracking-tighter">Carrinho e Finalização</h2>
        <div className="w-10 md:hidden"></div>
      </div>

      <div className="mb-10 bg-[#121212] p-2 rounded-2xl flex gap-2 max-w-4xl mx-auto">
         <div className={`flex-1 text-[11px] uppercase font-black text-center py-3 rounded-xl transition-all duration-300 ${step === 1 ? 'bg-[#1A1A1A] text-[#00FF00] shadow-lg' : 'text-gray-600'}`}>1. Revisão Itens</div>
         <div className={`flex-1 text-[11px] uppercase font-black text-center py-3 rounded-xl transition-all duration-300 ${step === 2 ? 'bg-[#1A1A1A] text-[#00FF00] shadow-lg' : 'text-gray-600'}`}>2. Endereço</div>
         <div className={`flex-1 text-[11px] uppercase font-black text-center py-3 rounded-xl transition-all duration-300 ${step === 3 ? 'bg-[#1A1A1A] text-[#00FF00] shadow-lg' : 'text-gray-600'}`}>3. Pagamento</div>
      </div>

      <div className="max-w-6xl mx-auto">
        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h3 className="text-xl font-bold mb-4 px-2">Itens Selecionados</h3>
              <div className="space-y-3">
                {items.map(item => (
                  <div key={item.id} className="bg-[#1A1A1A] p-5 rounded-2xl flex items-center gap-6 border border-[#222] hover:border-[#333] transition-colors">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-1">
                      <h4 className="font-bold text-lg">{item.name}</h4>
                      <p className="text-[#00FF00] font-black text-lg">R$ {(item.price * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                    </div>
                    <div className="flex items-center bg-[#121212] rounded-xl border border-[#222] overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-10 h-10 flex items-center justify-center text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition-colors"
                      >-</button>
                      <span className="w-10 text-center text-base font-black">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-10 h-10 flex items-center justify-center text-[#00FF00] hover:bg-[#00FF00]/10 transition-colors"
                      >+</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#121212] p-8 rounded-3xl border border-[#222] h-fit sticky top-24">
              <h3 className="text-xl font-bold mb-6">Resumo do Pedido</h3>
              <div className="space-y-4 border-b border-[#222] pb-6">
                <div className="flex justify-between text-gray-400 font-medium">
                   <span>Produtos</span>
                   <span>R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-gray-400 font-medium">
                   <span>Taxa de entrega</span>
                   <span className="text-[#00FF00] font-bold uppercase text-xs px-2 py-1 bg-[#00FF00]/10 rounded">Grátis</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-6">
                 <span className="text-xl font-bold uppercase tracking-tighter">Total</span>
                 <span className="text-3xl font-black text-[#00FF00]">
                    R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                 </span>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full bg-[#00FF00] text-black font-black py-5 rounded-2xl mt-8 text-xl shadow-[0_15px_40px_rgba(0,255,0,0.2)] transition-all active:scale-95 uppercase tracking-widest"
              >
                Próximo Passo
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-right-10">
             <div className="bg-[#1A1A1A] p-8 md:p-12 rounded-3xl border border-[#222] shadow-2xl">
                <h3 className="text-2xl font-black mb-8 text-center uppercase tracking-tighter">Onde vamos entregar?</h3>
                <AddressForm onSave={handleAddressSave} onCancel={() => setStep(1)} initialAddress={address || undefined} />
             </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-in fade-in slide-in-from-right-10">
             <div className="space-y-6">
                {/* Address Summary */}
                <div className="bg-[#1A1A1A] p-8 rounded-3xl border border-[#222] shadow-xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-[#00FF00]/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                   <div className="flex justify-between items-start mb-6 relative">
                     <h3 className="text-sm font-black text-gray-500 uppercase tracking-widest">Endereço Confirmado</h3>
                     <button onClick={() => setStep(2)} className="text-[#00FF00] text-xs font-black underline hover:opacity-80 transition-opacity">ALTERAR</button>
                   </div>
                   <div className="flex items-center gap-6 relative">
                      <div className="bg-[#00FF00]/10 p-4 rounded-2xl border border-[#00FF00]/20">
                        <svg className="w-8 h-8 text-[#00FF00]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      </div>
                      <div className="text-lg">
                         <p className="font-black text-white">{address?.street}, {address?.number}</p>
                         <p className="text-gray-500 font-medium">{address?.neighborhood}, {address?.city} - {address?.zipCode}</p>
                      </div>
                   </div>
                </div>

                {/* Payment Selection */}
                <div className="bg-[#1A1A1A] p-8 rounded-3xl border border-[#222] shadow-xl">
                   <h3 className="text-xl font-black mb-6 uppercase tracking-tight">Forma de Pagamento</h3>
                   <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                      {[
                        { id: 'pix', label: 'Pix Instantâneo', sub: '5% de Desconto Realizado no Atendimento' },
                        { id: 'card', label: 'Cartão na Entrega', sub: 'Crédito ou Débito (+3% Taxa)' },
                        { id: 'money', label: 'Dinheiro', sub: 'Pagamento na entrega, troco sob consulta' }
                      ].map((opt, i) => (
                         <label key={opt.id} className="flex items-center gap-5 p-5 rounded-2xl border border-[#222] bg-[#121212] hover:border-[#00FF00]/40 cursor-pointer transition-all group">
                            <div className="relative flex items-center justify-center">
                              <input type="radio" name="pay" defaultChecked={i === 0} className="peer appearance-none w-6 h-6 border-2 border-[#333] rounded-full checked:border-[#00FF00] transition-all" />
                              <div className="absolute w-3 h-3 bg-[#00FF00] rounded-full scale-0 peer-checked:scale-100 transition-transform"></div>
                            </div>
                            <div className="flex-1">
                               <span className="font-black block text-base text-white group-hover:text-[#00FF00] transition-colors">{opt.label}</span>
                               <span className="text-[11px] text-gray-500 uppercase font-black tracking-wider">{opt.sub}</span>
                            </div>
                         </label>
                      ))}
                   </div>
                </div>
             </div>

             <div className="bg-[#121212] p-10 rounded-3xl border-2 border-[#00FF00]/10 flex flex-col justify-between">
                <div>
                   <h3 className="text-2xl font-black mb-8 uppercase text-[#00FF00]">Resumo Final</h3>
                   <div className="space-y-4 mb-10">
                      <div className="flex justify-between text-gray-400 font-bold uppercase text-xs tracking-widest">
                         <span>Valor dos Produtos</span>
                         <span>R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                      </div>
                      <div className="flex justify-between text-white font-black text-2xl border-t border-[#222] pt-6">
                         <span>TOTAL</span>
                         <span className="text-[#00FF00]">R$ {totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                      </div>
                   </div>
                </div>

                <div className="space-y-4">
                  <button
                   onClick={handleFinish}
                   className="w-full bg-[#00FF00] text-black font-black py-6 rounded-2xl text-2xl flex items-center justify-center gap-4 shadow-[0_20px_50px_rgba(0,255,0,0.3)] hover:scale-[1.02] transition-all active:scale-95 uppercase"
                 >
                   <span>Fechar Pedido</span>
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                 </button>
                 
                 <p className="text-center text-gray-600 text-[10px] font-bold uppercase tracking-tighter">
                    Ao clicar, seu pedido será processado e você será notificado.
                 </p>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
