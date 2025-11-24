import React from 'react';

interface ActionButtonsProps {
  onCreateAccount: () => void;
  onLogin: () => void;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({ onCreateAccount, onLogin }) => {
  return (
    <div className="flex flex-col gap-8 mt-[93px]">
      <button
        onClick={onCreateAccount}
        className="bg-sky-400 shadow-[0px_10px_15px_2px_rgba(83,21,119,0.2)] flex flex-col items-center text-white text-xl font-bold justify-center px-[70px] py-5 rounded-[20px] transition-all duration-200 hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
        aria-label="Create new account"
      >
        Criar Conta
      </button>
      <button
        onClick={onLogin}
        className="bg-[rgba(255,255,255,0)] shadow-[0px_10px_15px_2px_rgba(83,21,119,0.2)] border-sky-400 flex flex-col items-center text-sky-400 text-xl font-bold whitespace-nowrap justify-center px-[70px] py-[21px] rounded-[20px] border-solid border-4 transition-all duration-200 hover:bg-sky-50 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
        aria-label="Login to existing account"
      >
        Entrar
      </button>
    </div>
  );
};
