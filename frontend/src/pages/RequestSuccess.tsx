import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const RequestSuccess = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[rgba(244,255,255,1)] flex flex-col">
      <div className="max-w-[480px] mx-auto px-6 py-8 flex-1 flex flex-col">
        {/* Success Message */}
        <div className="mb-12">
          <h1 className="text-[rgba(52,45,80,1)] text-[32px] font-bold mb-3 text-center">
            Parabéns
          </h1>
          <p className="text-[rgba(105,101,121,1)] text-base text-center">
            Seu pedido de agendamento foi enviado com sucesso
          </p>
        </div>

        {/* Information Box */}
        <div className="bg-white rounded-[16px] p-6 shadow-[0px_4px_12px_rgba(52,45,80,0.08)] border border-[rgba(52,45,80,0.06)] mb-6">
          <h2 className="text-[rgba(52,45,80,1)] text-lg font-bold mb-4">
            Informações extras
          </h2>
          
          <p className="text-[rgba(105,101,121,1)] text-sm leading-relaxed">
            Pode levar alguns dias até que o proprietário aprove seu pedido
          </p>
        </div>

        {/* Additional Information - Right Aligned */}
        <div className="text-right space-y-3 mb-8">
          <p className="text-[rgba(105,101,121,1)] text-sm font-semibold">
            Por favor seja paciente
          </p>
          
          <p className="text-[rgba(105,101,121,1)] text-sm">
            Em casos de emergência é possível cancelar o pedido
          </p>
          
          <div>
            <p className="text-[rgba(105,101,121,1)] text-sm mb-2">
              Para mais informações
            </p>
            <a
              href="tel:+5514990000000"
              className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:underline text-sm"
            >
              <Phone className="w-4 h-4" />
              (14) 99000-0000
            </a>
          </div>
        </div>

        {/* Spacer to push button to bottom */}
        <div className="flex-1" />

        {/* Back Button */}
        <div className="pb-4">
          <Button
            onClick={handleGoBack}
            className="w-14 h-14 rounded-full bg-sky-400 hover:bg-sky-500 text-white shadow-[0px_4px_12px_rgba(91,198,232,0.3)] p-0"
          >
            <ArrowLeft className="w-7 h-7" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RequestSuccess;
