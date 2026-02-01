
import React, { useState } from 'react';
import { Address } from '../types';

interface AddressFormProps {
  initialAddress?: Address;
  onSave: (address: Address) => void;
  onCancel?: () => void;
}

const AddressForm: React.FC<AddressFormProps> = ({ initialAddress, onSave, onCancel }) => {
  const [address, setAddress] = useState<Address>(initialAddress || {
    street: '',
    number: '',
    neighborhood: '',
    complement: '',
    city: '',
    zipCode: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(address);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-2">
          <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">CEP</label>
          <input
            type="text"
            name="zipCode"
            value={address.zipCode}
            onChange={handleChange}
            placeholder="00000-000"
            className="w-full bg-[#121212] border border-[#222] rounded-xl py-3 px-4 text-white focus:border-[#00FF00]/50 outline-none transition-colors"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Rua / Logradouro</label>
        <input
          type="text"
          name="street"
          value={address.street}
          onChange={handleChange}
          placeholder="Ex: Av. Paulista"
          className="w-full bg-[#121212] border border-[#222] rounded-xl py-3 px-4 text-white focus:border-[#00FF00]/50 outline-none transition-colors"
          required
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Número</label>
          <input
            type="text"
            name="number"
            value={address.number}
            onChange={handleChange}
            placeholder="123"
            className="w-full bg-[#121212] border border-[#222] rounded-xl py-3 px-4 text-white focus:border-[#00FF00]/50 outline-none transition-colors"
            required
          />
        </div>
        <div className="col-span-2">
          <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Bairro</label>
          <input
            type="text"
            name="neighborhood"
            value={address.neighborhood}
            onChange={handleChange}
            placeholder="Ex: Centro"
            className="w-full bg-[#121212] border border-[#222] rounded-xl py-3 px-4 text-white focus:border-[#00FF00]/50 outline-none transition-colors"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Complemento (Opcional)</label>
        <input
          type="text"
          name="complement"
          value={address.complement}
          onChange={handleChange}
          placeholder="Apto, Bloco, etc."
          className="w-full bg-[#121212] border border-[#222] rounded-xl py-3 px-4 text-white focus:border-[#00FF00]/50 outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1 ml-1">Cidade</label>
        <input
          type="text"
          name="city"
          value={address.city}
          onChange={handleChange}
          placeholder="Ex: São Paulo"
          className="w-full bg-[#121212] border border-[#222] rounded-xl py-3 px-4 text-white focus:border-[#00FF00]/50 outline-none transition-colors"
          required
        />
      </div>

      <div className="pt-4 flex gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-[#1A1A1A] text-gray-400 font-bold py-4 rounded-2xl transition-all active:scale-95"
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          className="flex-[2] bg-[#00FF00] text-black font-extrabold py-4 rounded-2xl shadow-[0_10px_30px_rgba(0,255,0,0.2)] transition-all active:scale-95"
        >
          Confirmar Endereço
        </button>
      </div>
    </form>
  );
};

export default AddressForm;
