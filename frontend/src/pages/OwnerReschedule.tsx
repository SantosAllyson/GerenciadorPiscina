import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, User, Phone } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { apiRequest } from '@/lib/api';

interface ClientData {
  username: string;
  name: string;
  cellphone: string;
}

const OwnerReschedule = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [clientData, setClientData] = useState<ClientData | null>(null);

  useEffect(() => {
    const fetchClientData = async () => {
      const clientId = searchParams.get('client');
      if (!clientId) {
        toast({
          title: 'Erro',
          description: 'ID do cliente não encontrado',
          variant: 'destructive',
        });
        return;
      }

      const response = await apiRequest<ClientData>(`/api/clients/${clientId}/card`, 'GET');
      
      if (response.error) {
        toast({
          title: 'Erro',
          description: response.message,
          variant: 'destructive',
        });
      } else if (response.data) {
        setClientData(response.data);
      }
    };

    fetchClientData();
  }, [searchParams, toast]);

  const handleSubmit = async () => {
    if (!startDate) {
      toast({
        title: 'Erro',
        description: 'Por favor, selecione ao menos a data de início.',
        variant: 'destructive',
      });
      return;
    }

    const formattedStartDate = format(startDate, 'yyyy-MM-dd');
    const formattedEndDate = endDate ? format(endDate, 'yyyy-MM-dd') : formattedStartDate;

    const response = await apiRequest(
      `/api/schedule-requests/reschedule/${id}?startDate=${formattedStartDate}&endDate=${formattedEndDate}`,
      'PUT'
    );

    toast({
      title: response.error ? "Erro" : "Sucesso",
      description: response.message,
      variant: response.error ? "destructive" : "default",
    });

    if (!response.error) {
      setTimeout(() => {
        navigate('/owner');
      }, 1500);
    }
  };

  const handleCancel = () => {
    navigate('/owner');
  };

  return (
    <div className="min-h-screen bg-[rgba(244,255,255,1)] pb-24">
      <div className="max-w-[480px] mx-auto px-6 py-8">
        {/* Header */}
        <h1 className="text-[rgba(52,45,80,1)] text-[32px] font-bold mb-2 leading-tight text-center">
          Reagendar Pedido
        </h1>
        <p className="text-[rgba(105,101,121,1)] text-base mb-8 text-center">
          Modifique os campos para concluir o reagendamento
        </p>

        {/* Date Fields */}
        <div className="space-y-4 mb-6">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'w-full justify-start text-left font-normal h-14 bg-white border-[rgba(52,45,80,0.06)] rounded-[12px]',
                  !startDate && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {startDate ? format(startDate, 'dd/MM/yyyy', { locale: ptBR }) : 'Selecione a data de início'}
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
                  'w-full justify-start text-left font-normal h-14 bg-white border-[rgba(52,45,80,0.06)] rounded-[12px]',
                  !endDate && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {endDate ? format(endDate, 'dd/MM/yyyy', { locale: ptBR }) : 'Selecione a data de término'}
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

        {/* User Info Card */}
        {clientData && (
          <div className="bg-white rounded-[16px] p-5 shadow-[0px_4px_12px_rgba(52,45,80,0.08)] border border-[rgba(52,45,80,0.06)] mb-8">
            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-[rgba(105,101,121,1)] flex-shrink-0 mt-1" />
              <div className="flex-1">
                <p className="text-[rgba(105,101,121,1)] text-sm mb-1">
                  {clientData.username}
                </p>
                <p className="text-[rgba(52,45,80,1)] font-semibold text-base mb-2">
                  {clientData.name}
                </p>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <a
                    href={`tel:${clientData.cellphone?.replace(/[^\d]/g, '') || ''}`}
                    className="text-emerald-600 text-sm font-medium hover:underline"
                  >
                    {clientData.cellphone || 'N/A'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={handleSubmit}
            className="w-full h-14 bg-sky-400 hover:bg-sky-500 text-white font-semibold text-base rounded-[12px] shadow-[0px_4px_12px_rgba(91,198,232,0.3)]"
          >
            Concluir Reagendamento
          </Button>
          <Button
            onClick={handleCancel}
            variant="outline"
            className="w-full h-14 bg-white border-2 border-sky-400 text-sky-400 hover:bg-sky-50 font-semibold text-base rounded-[12px]"
          >
            Cancelar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OwnerReschedule;
