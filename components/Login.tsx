
import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length > 8) {
      onLogin();
    }
  };

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <img src="https://i.ibb.co/LzTds9n4/image-3.png" alt="Logo" className="h-14 mb-10 object-contain" />
      
      <h2 className="text-2xl font-bold mb-2">Seja bem-vindo</h2>
      <p className="text-gray-400 mb-8 max-w-[260px]">Acesse sua conta ou cadastre-se com seu telefone.</p>

      <form onSubmit={handleSubmit} className="w-full space-y-4">
        <div className="flex gap-2">
          <div className="bg-[#121212] border border-[#222] rounded-2xl py-4 px-4 text-gray-500 font-bold">
            +55
          </div>
          <input
            type="tel"
            placeholder="(00) 00000-0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="flex-1 bg-[#121212] border border-[#222] rounded-2xl py-4 px-6 focus:outline-none focus:border-[#00FF00]/50"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#00FF00] text-black font-extrabold py-4 rounded-2xl text-lg transition-transform active:scale-95 shadow-[0_10px_30px_rgba(0,255,0,0.15)]"
        >
          Fazer login
        </button>
      </form>

      <p className="mt-8 text-xs text-gray-600 px-10">
        Ao continuar, você concorda com nossos termos de uso e políticas de privacidade.
      </p>
    </div>
  );
};

export default Login;
