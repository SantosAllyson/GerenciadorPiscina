import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { OwnerRequestCard } from '@/components/OwnerRequestCard';
import { ScrollableWithArrows } from '@/components/ScrollableWithArrows';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format, getDaysInMonth, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { apiRequest } from '@/lib/api';

interface Request {
  id: string;
  clientId: string;
  date: string;
  schedule: string;
  price: string;
  status: 'pendente' | 'aceito' | 'recusado';
  dayOfWeek: string;
  dayOfMonth: number;
  month: string;
  clientUsername: string;
  clientName: string;
  clientPhone: string;
}

type StatusFilter = 'all' | 'pendente' | 'aceito' | 'recusado';

const mockRequests: Request[] = [
  {
    id: '1',
    clientId: '1',
    date: '22/10/2025',
    schedule: 'Apenas Quarta',
    price: 'R$ 500',
    status: 'pendente',
    dayOfWeek: 'Quarta',
    dayOfMonth: 22,
    month: 'Outubro',
    clientUsername: '@jorgemachado',
    clientName: 'Jorge Machado da Silva',
    clientPhone: '(14) 96002-0002',
  },
  {
    id: '2',
    clientId: '2',
    date: '23/10/2025',
    schedule: 'Quinta e Sexta',
    price: 'R$ 800',
    status: 'aceito',
    dayOfWeek: 'Quinta',
    dayOfMonth: 23,
    month: 'Outubro',
    clientUsername: '@mariasantos',
    clientName: 'Maria Santos',
    clientPhone: '(11) 98765-4321',
  },
  {
    id: '3',
    clientId: '3',
    date: '24/10/2025',
    schedule: 'Final de Semana',
    price: 'R$ 1200',
    status: 'pendente',
    dayOfWeek: 'Sexta',
    dayOfMonth: 24,
    month: 'Outubro',
    clientUsername: '@pedrosilva',
    clientName: 'Pedro Silva',
    clientPhone: '(21) 99876-5432',
  },
  {
    id: '4',
    clientId: '4',
    date: '25/10/2025',
    schedule: 'Apenas Sábado',
    price: 'R$ 600',
    status: 'recusado',
    dayOfWeek: 'Sábado',
    dayOfMonth: 25,
    month: 'Outubro',
    clientUsername: '@anaoliveira',
    clientName: 'Ana Oliveira',
    clientPhone: '(85) 97654-3210',
  },
  {
    id: '5',
    clientId: '5',
    date: '15/11/2025',
    schedule: 'Segunda a Sexta',
    price: 'R$ 2000',
    status: 'pendente',
    dayOfWeek: 'Sábado',
    dayOfMonth: 15,
    month: 'Novembro',
    clientUsername: '@carlosfernandes',
    clientName: 'Carlos Fernandes',
    clientPhone: '(48) 96543-2109',
  },
];

const OwnerDashboard = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [activeStatus, setActiveStatus] = useState<StatusFilter>('all');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const currentMonthName = format(new Date(), 'MMMM', { locale: ptBR });
  const capitalizedMonth = currentMonthName.charAt(0).toUpperCase() + currentMonthName.slice(1);
  const [selectedMonth, setSelectedMonth] = useState<string>(capitalizedMonth);
  const [requests, setRequests] = useState<Request[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const months = [
    { name: 'Janeiro', index: 0 },
    { name: 'Fevereiro', index: 1 },
    { name: 'Março', index: 2 },
    { name: 'Abril', index: 3 },
    { name: 'Maio', index: 4 },
    { name: 'Junho', index: 5 },
    { name: 'Julho', index: 6 },
    { name: 'Agosto', index: 7 },
    { name: 'Setembro', index: 8 },
    { name: 'Outubro', index: 9 },
    { name: 'Novembro', index: 10 },
    { name: 'Dezembro', index: 11 },
  ];

  // Generate all days for the selected month
  const availableDays = useMemo(() => {
    const monthData = months.find(m => m.name === selectedMonth);
    if (!monthData) return [];

    const year = 2025; // Using 2025 as the year
    const daysInMonth = getDaysInMonth(new Date(year, monthData.index));
    
    return Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const date = new Date(year, monthData.index, day);
      const dayName = format(date, 'EEEEEE', { locale: ptBR }); // Short day name
      
      return {
        day,
        name: dayName.charAt(0).toUpperCase() + dayName.slice(1),
      };
    });
  }, [selectedMonth]);

  useEffect(() => {
    const fetchRequests = async () => {
      setIsLoading(true);
      const monthData = months.find(m => m.name === selectedMonth);
      if (!monthData) return;

      const currentYear = new Date().getFullYear();
      const monthNumber = monthData.index + 1;
      
      // On initial load, only pass month parameter
      let url = `/api/schedule-requests/filter?month=${monthNumber}`;
      
      // After initial load, include optional parameters
      if (!isInitialLoad) {
        url += `&year=${currentYear}`;
        if (selectedDay !== null) {
          url += `&day=${selectedDay}`;
        }
      }

      const response = await apiRequest(url, 'GET');
      
      if (response.error) {
        toast({
          title: "Erro",
          description: response.message,
          variant: "destructive",
        });
      } else if (response.data && Array.isArray(response.data)) {
        setRequests(response.data.map((item: any) => ({
          id: item.id.toString(),
          clientId: item.clientId?.toString() || '',
          date: format(parseISO(item.startDate), 'dd/MM/yyyy'),
          schedule: item.interval,
          price: item.price,
          status: item.status,
          dayOfWeek: '',
          dayOfMonth: new Date(item.startDate).getDate(),
          month: selectedMonth,
          clientUsername: '',
          clientName: '',
          clientPhone: '',
        })));
      }
      
      setIsLoading(false);
      
      // Mark initial load as complete
      if (isInitialLoad) {
        setIsInitialLoad(false);
      }
    };

    fetchRequests();
  }, [selectedMonth, selectedDay]);

  const filteredRequests = requests.filter((request) => {
    return activeStatus === 'all' || request.status === activeStatus;
  });

  const handleAccept = async (id: string) => {
    const response = await apiRequest(`/api/schedule-requests/answer/${id}?accept=true`, 'PATCH');
    
    if (response.error) {
      toast({
        title: "Erro",
        description: response.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: 'Agendamento aceito',
        description: 'O agendamento foi aceito com sucesso.',
      });
      // Refresh the list
      const monthData = months.find(m => m.name === selectedMonth);
      if (monthData) {
        const currentYear = new Date().getFullYear();
        const monthNumber = monthData.index + 1;
        let url = `/api/schedule-requests/filter?month=${monthNumber}&year=${currentYear}`;
        if (selectedDay !== null) {
          url += `&day=${selectedDay}`;
        }
        const refreshResponse = await apiRequest(url, 'GET');
        if (!refreshResponse.error && refreshResponse.data && Array.isArray(refreshResponse.data)) {
          setRequests(refreshResponse.data.map((item: any) => ({
            id: item.id.toString(),
            clientId: item.clientId?.toString() || '',
            date: format(parseISO(item.startDate), 'dd/MM/yyyy'),
            schedule: item.interval,
            price: item.price,
            status: item.status,
            dayOfWeek: '',
            dayOfMonth: new Date(item.startDate).getDate(),
            month: selectedMonth,
            clientUsername: '',
            clientName: '',
            clientPhone: '',
          })));
        }
      }
    }
  };

  const handleRefuse = async (id: string) => {
    const response = await apiRequest(`/api/schedule-requests/answer/${id}?accept=false`, 'PATCH');
    
    if (response.error) {
      toast({
        title: "Erro",
        description: response.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: 'Agendamento recusado',
        description: 'O agendamento foi recusado.',
        variant: 'destructive',
      });
      // Refresh the list
      const monthData = months.find(m => m.name === selectedMonth);
      if (monthData) {
        const currentYear = new Date().getFullYear();
        const monthNumber = monthData.index + 1;
        let url = `/api/schedule-requests/filter?month=${monthNumber}&year=${currentYear}`;
        if (selectedDay !== null) {
          url += `&day=${selectedDay}`;
        }
        const refreshResponse = await apiRequest(url, 'GET');
        if (!refreshResponse.error && refreshResponse.data && Array.isArray(refreshResponse.data)) {
          setRequests(refreshResponse.data.map((item: any) => ({
            id: item.id.toString(),
            clientId: item.clientId?.toString() || '',
            date: format(parseISO(item.startDate), 'dd/MM/yyyy'),
            schedule: item.interval,
            price: item.price,
            status: item.status,
            dayOfWeek: '',
            dayOfMonth: new Date(item.startDate).getDate(),
            month: selectedMonth,
            clientUsername: '',
            clientName: '',
            clientPhone: '',
          })));
        }
      }
    }
  };

  const handleCancel = async (id: string) => {
    const response = await apiRequest(`/api/schedule-requests/cancel/${id}`, 'DELETE');
    
    toast({
      title: response.error ? "Erro" : "Sucesso",
      description: response.message,
      variant: response.error ? "destructive" : "default",
    });

    if (!response.error) {
      // Refresh the list
      const monthData = months.find(m => m.name === selectedMonth);
      if (monthData) {
        const currentYear = new Date().getFullYear();
        const monthNumber = monthData.index + 1;
        let url = `/api/schedule-requests/filter?month=${monthNumber}&year=${currentYear}`;
        if (selectedDay !== null) {
          url += `&day=${selectedDay}`;
        }
        const refreshResponse = await apiRequest(url, 'GET');
        if (!refreshResponse.error && refreshResponse.data && Array.isArray(refreshResponse.data)) {
          setRequests(refreshResponse.data.map((item: any) => ({
            id: item.id.toString(),
            clientId: item.clientId?.toString() || '',
            date: format(parseISO(item.startDate), 'dd/MM/yyyy'),
            schedule: item.interval,
            price: item.price,
            status: item.status,
            dayOfWeek: '',
            dayOfMonth: new Date(item.startDate).getDate(),
            month: selectedMonth,
            clientUsername: '',
            clientName: '',
            clientPhone: '',
          })));
        }
      }
    }
  };

  const handleReschedule = (id: string) => {
    const request = requests.find(r => r.id === id);
    if (request && request.clientId) {
      navigate(`/owner/reschedule/${id}?client=${request.clientId}`);
    } else {
      navigate(`/owner/reschedule/${id}`);
    }
  };

  return (
    <div className="min-h-screen bg-[rgba(244,255,255,1)] pb-24">
      <div className="max-w-[480px] mx-auto px-6 py-8">
        {/* Header */}
        <h1 className="text-[rgba(52,45,80,1)] text-[32px] font-bold mb-8 leading-tight text-center">
          Agendamentos
        </h1>

        {/* Date Filter */}
        <div className="mb-5">
          <ScrollableWithArrows>
            <div className="flex gap-2.5 pb-2 min-w-max">
              {availableDays.map((item) => (
                <button
                  key={item.day}
                  onClick={() => setSelectedDay(selectedDay === item.day ? null : item.day)}
                  className={`flex-shrink-0 px-5 py-3 rounded-[12px] transition-all duration-200 ${
                    selectedDay === item.day
                      ? 'bg-sky-400 text-white shadow-[0px_4px_12px_rgba(91,198,232,0.3)]'
                      : 'bg-white text-[rgba(52,45,80,1)] border border-[rgba(52,45,80,0.06)]'
                  }`}
                >
                  <div className="text-xl font-bold">{item.day}</div>
                  <div className="text-sm font-medium">{item.name}</div>
                </button>
              ))}
            </div>
          </ScrollableWithArrows>
        </div>

        {/* Month Filter */}
        <div className="mb-5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-between bg-white border-[rgba(52,45,80,0.06)] text-[rgba(52,45,80,1)] font-semibold text-base h-12 rounded-[12px]"
              >
                {selectedMonth}
                <ChevronDown className="h-5 w-5 text-[rgba(105,101,121,1)]" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[432px] bg-white z-50">
              {months.map((month) => (
                <DropdownMenuItem
                  key={month.name}
                  onClick={() => {
                    setSelectedMonth(month.name);
                    setSelectedDay(null); // Reset selected day when month changes
                  }}
                  className="cursor-pointer text-base"
                >
                  {month.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Status Filter Tags */}
        <div className="mb-6">
          <ScrollableWithArrows>
            <div className="flex gap-2.5 pb-2 min-w-max">
              <button
                onClick={() => setActiveStatus('all')}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeStatus === 'all'
                    ? 'bg-sky-400 text-white shadow-[0px_2px_8px_rgba(91,198,232,0.3)]'
                    : 'bg-white text-[rgba(52,45,80,1)] border border-[rgba(52,45,80,0.06)]'
                }`}
              >
                Todos
              </button>
              <button
                onClick={() => setActiveStatus('pendente')}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeStatus === 'pendente'
                    ? 'bg-sky-400 text-white shadow-[0px_2px_8px_rgba(91,198,232,0.3)]'
                    : 'bg-white text-[rgba(52,45,80,1)] border border-[rgba(52,45,80,0.06)]'
                }`}
              >
                Pendente
              </button>
              <button
                onClick={() => setActiveStatus('aceito')}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeStatus === 'aceito'
                    ? 'bg-sky-400 text-white shadow-[0px_2px_8px_rgba(91,198,232,0.3)]'
                    : 'bg-white text-[rgba(52,45,80,1)] border border-[rgba(52,45,80,0.06)]'
                }`}
              >
                Aceito
              </button>
              <button
                onClick={() => setActiveStatus('recusado')}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeStatus === 'recusado'
                    ? 'bg-sky-400 text-white shadow-[0px_2px_8px_rgba(91,198,232,0.3)]'
                    : 'bg-white text-[rgba(52,45,80,1)] border border-[rgba(52,45,80,0.06)]'
                }`}
              >
                Recusado
              </button>
            </div>
          </ScrollableWithArrows>
        </div>

        {/* Request Cards */}
        <div className="space-y-4">
          {filteredRequests.map((request) => (
            <OwnerRequestCard
              key={request.id}
              request={request}
              onAccept={handleAccept}
              onRefuse={handleRefuse}
              onReschedule={handleReschedule}
              onCancel={handleCancel}
            />
          ))}
          {filteredRequests.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[rgba(105,101,121,1)] text-lg">
                Nenhum agendamento encontrado.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
