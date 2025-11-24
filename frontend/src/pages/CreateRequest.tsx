import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, Phone } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { apiRequest } from '@/lib/api';
import { toast } from '@/hooks/use-toast';

const CreateRequest = () => {
  const navigate = useNavigate();
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!startDate || !endDate) {
      toast({
        title: "Erro",
        description: "Por favor, selecione as datas de início e fim.",
        variant: "destructive",
      });
      return;
    }

    const clientId = localStorage.getItem('id');
    if (!clientId) {
      toast({
        title: "Erro",
        description: "Usuário não autenticado.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    const requestBody = {
      startDate: format(startDate, 'yyyy-MM-dd'),
      endDate: format(endDate, 'yyyy-MM-dd'),
      clientId: parseInt(clientId),
    };

    const response = await apiRequest('/api/schedule-requests', 'POST', requestBody);
    
    setIsLoading(false);

    if (response.error) {
      toast({
        title: "Erro",
        description: response.message,
        variant: "destructive",
      });
    } else {
      navigate('/request-success');
    }
  };

  const handleCancel = () => {
    navigate('/home');
  };

  return (
    <main className="min-h-screen bg-[rgba(244,255,255,1)]">
      <div className="flex max-w-[480px] w-full flex-col mx-auto px-6 py-8">
        <h1 className="text-[rgba(52,45,80,1)] text-[28px] font-bold leading-tight mb-8 text-center">
          Requisitar<br />Agendamento
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Date pickers */}
          <div className="flex flex-col gap-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    'w-full justify-start text-left font-normal bg-white border border-[rgba(52,45,80,0.06)] rounded-[12px] h-12 px-4 hover:border-[rgba(52,45,80,0.12)] transition-colors',
                    !startDate && 'text-[rgba(105,101,121,0.6)]'
                  )}
                >
                  {startDate ? (
                    format(startDate, 'dd/MM/yyyy', { locale: ptBR })
                  ) : (
                    <span className="text-sm">Data de Início</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    'w-full justify-start text-left font-normal bg-white border border-[rgba(52,45,80,0.06)] rounded-[12px] h-12 px-4 hover:border-[rgba(52,45,80,0.12)] transition-colors',
                    !endDate && 'text-[rgba(105,101,121,0.6)]'
                  )}
                >
                  {endDate ? (
                    format(endDate, 'dd/MM/yyyy', { locale: ptBR })
                  ) : (
                    <span className="text-sm">Data de Final</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={setEndDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Heading and phone outside the box */}
          <div className="mt-6 mb-4">
            <h2 className="text-[rgba(52,45,80,1)] text-lg font-bold leading-tight mb-1 text-center">
              Informações Relevantes
            </h2>
            <p className="text-[rgba(105,101,121,1)] text-xs leading-relaxed mb-4 text-center">
              Algumas das informações exibidas podem ser negociadas
            </p>

            {/* Phone */}
            <div className="flex items-center justify-end gap-2">
              <Phone className="w-4 h-4 text-[#25D366] flex-shrink-0" />
              <a 
                href="tel:+5514960900002" 
                className="text-[#25D366] text-sm font-medium hover:underline"
              >
                (14) 96090-0002
              </a>
            </div>
          </div>

          {/* Pricing section */}
          <div className="bg-white rounded-[16px] p-5 shadow-[0px_4px_12px_rgba(52,45,80,0.08)] border border-[rgba(52,45,80,0.04)] mb-3">
            <h3 className="text-[rgba(52,45,80,1)] text-sm font-semibold leading-tight mb-3">
              Preço estimado da Diária
            </h3>
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-sky-400 text-base font-bold">R$ 550</span>
                <span className="text-[rgba(105,101,121,1)] text-xs">dia comum</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-sky-400 text-base font-bold">R$ 600</span>
                <span className="text-[rgba(105,101,121,1)] text-xs">final de ano</span>
              </div>
            </div>
          </div>

          {/* Schedule section */}
          <div className="bg-white rounded-[16px] p-5 shadow-[0px_4px_12px_rgba(52,45,80,0.08)] border border-[rgba(52,45,80,0.04)]">
            <h3 className="text-[rgba(52,45,80,1)] text-sm font-semibold leading-tight mb-3">
              Horários
            </h3>
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-sky-400 text-base font-bold">8h</span>
                <span className="text-[rgba(105,101,121,1)] text-xs">
                  buscar chave no local
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-sky-400 text-base font-bold">20h</span>
                <span className="text-[rgba(105,101,121,1)] text-xs">
                  devolver a chave ao proprietário
                </span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3 mt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-sky-400 text-white rounded-[12px] py-3 px-6 shadow-[0px_4px_12px_rgba(91,198,232,0.3)] font-semibold text-base transition-all duration-200 hover:bg-sky-500 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Enviando...' : 'Requisitar Agendamento'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="w-full bg-white text-sky-400 rounded-[12px] py-3 px-6 border-2 border-sky-400 font-semibold text-base transition-all duration-200 hover:bg-sky-50 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CreateRequest;
