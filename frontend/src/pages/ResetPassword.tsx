import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const userId = localStorage.getItem('temporaryUserId');
    if (!userId) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: "Sessão expirada. Por favor, tente novamente.",
      });
      navigate('/forgot-password');
      return;
    }

    setIsLoading(true);

    const response = await apiRequest(`/api/users/${userId}/password?changeTo=${encodeURIComponent(newPassword)}`, 'PATCH');
    
    setIsLoading(false);

    if (response.error) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: response.message,
      });
      return;
    }

    localStorage.removeItem('temporaryUserId');
    toast({
      title: "Sucesso",
      description: "Senha alterada com sucesso!",
    });
    navigate('/login');
  };

  return (
    <main className="min-h-screen bg-[rgba(244,255,255,1)] flex justify-center items-center">
      <div className="flex max-w-[480px] w-full flex-col items-stretch mx-auto px-[21px] py-[69px]">
        <h1 className="text-[rgba(52,45,80,1)] text-[32px] font-bold text-center mb-[21px]">
          Alterar senha
        </h1>
        
        <p className="text-[rgba(105,101,121,1)] text-lg text-center mb-[40px]">
          Informe a sua nova senha
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label 
              htmlFor="newPassword" 
              className="text-[rgba(105,101,121,1)] text-lg font-semibold"
            >
              Nova Senha
            </label>
            <input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="bg-white border-2 border-[rgba(52,45,80,0.2)] rounded-[12px] px-4 py-3 text-[rgba(52,45,80,1)] text-lg focus:outline-none focus:border-sky-400 transition-colors"
              placeholder=""
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="bg-sky-400 shadow-[0px_10px_15px_2px_rgba(83,21,119,0.2)] text-white text-xl font-bold py-5 rounded-[20px] transition-all duration-200 hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Alterando...' : 'Alterar Senha'}
          </button>

          <div className="text-center mt-4">
            <p className="text-[rgba(105,101,121,1)] text-base">
              gostaria de voltar?{' '}
              <Link 
                to="/login" 
                className="text-sky-400 font-semibold hover:underline"
              >
                voltar
              </Link>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
};

export default ResetPassword;
