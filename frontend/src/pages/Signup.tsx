import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

const Signup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [cellphoneNumber, setCellphoneNumber] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const response = await apiRequest(
      '/api/clients',
      'POST',
      { name, cellphoneNumber, username, password }
    );

    setIsLoading(false);

    if (response.error) {
      toast({
        variant: 'destructive',
        title: 'Erro ao criar conta',
        description: response.message,
      });
    } else {
      toast({
        title: 'Conta criada com sucesso!',
        description: 'Você será redirecionado para o login.',
      });
      setTimeout(() => navigate('/login'), 1500);
    }
  };

  return (
    <main className="min-h-screen bg-[rgba(244,255,255,1)] flex justify-center items-center">
      <div className="flex max-w-[480px] w-full flex-col items-stretch mx-auto px-[21px] py-[69px]">
        <h1 className="text-[rgba(52,45,80,1)] text-[32px] font-bold text-center mb-[40px]">
          Criar Conta
        </h1>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label 
              htmlFor="name" 
              className="text-[rgba(105,101,121,1)] text-lg font-semibold"
            >
              Nome Completo
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-white border-2 border-[rgba(52,45,80,0.2)] rounded-[12px] px-4 py-3 text-[rgba(52,45,80,1)] text-lg focus:outline-none focus:border-sky-400 transition-colors"
              placeholder=""
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label 
              htmlFor="cellphoneNumber" 
              className="text-[rgba(105,101,121,1)] text-lg font-semibold"
            >
              Telefone
            </label>
            <input
              id="cellphoneNumber"
              type="tel"
              value={cellphoneNumber}
              onChange={(e) => setCellphoneNumber(e.target.value)}
              className="bg-white border-2 border-[rgba(52,45,80,0.2)] rounded-[12px] px-4 py-3 text-[rgba(52,45,80,1)] text-lg focus:outline-none focus:border-sky-400 transition-colors"
              placeholder=""
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label 
              htmlFor="username" 
              className="text-[rgba(105,101,121,1)] text-lg font-semibold"
            >
              Nome de Usuário
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-white border-2 border-[rgba(52,45,80,0.2)] rounded-[12px] px-4 py-3 text-[rgba(52,45,80,1)] text-lg focus:outline-none focus:border-sky-400 transition-colors"
              placeholder=""
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label 
              htmlFor="password" 
              className="text-[rgba(105,101,121,1)] text-lg font-semibold"
            >
              Senha
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white border-2 border-[rgba(52,45,80,0.2)] rounded-[12px] px-4 py-3 text-[rgba(52,45,80,1)] text-lg focus:outline-none focus:border-sky-400 transition-colors"
              placeholder=""
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="bg-sky-400 shadow-[0px_10px_15px_2px_rgba(83,21,119,0.2)] text-white text-xl font-bold py-5 rounded-[20px] transition-all duration-200 hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Criando conta...' : 'Criar Conta'}
          </button>

          <div className="text-center mt-4">
            <p className="text-[rgba(105,101,121,1)] text-base">
              já tem uma conta?{' '}
              <Link 
                to="/login" 
                className="text-sky-400 font-semibold hover:underline"
              >
                entrar
              </Link>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Signup;
