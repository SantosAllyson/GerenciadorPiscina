import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeroSection } from '@/components/HeroSection';
import { ActionButtons } from '@/components/ActionButtons';

const Index = () => {
  const navigate = useNavigate();

  const handleCreateAccount = () => {
    navigate('/signup');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <main className="min-h-screen bg-[rgba(244,255,255,1)] flex justify-center items-center">
      <div className="flex max-w-[480px] w-full flex-col overflow-hidden items-stretch mx-auto px-[21px] py-[69px]">
        <HeroSection
          imageUrl="https://api.builder.io/api/v1/image/assets/TEMP/66c1c8cfcdd27ec768a10bd3ca6b4e13290bcd3f?placeholderIfAbsent=true"
          title="Locais com Piscina, na Hora Certa"
          subtitle="Descubra e agende espaços para lazer, eventos e descanso."
        />
        <ActionButtons
          onCreateAccount={handleCreateAccount}
          onLogin={handleLogin}
        />
      </div>
    </main>
  );
};

export default Index;
