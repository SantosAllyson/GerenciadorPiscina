import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScrollableWithArrows } from '@/components/ScrollableWithArrows';
import { RequestCard } from '@/components/RequestCard';
import { Plus } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { toast } from '@/hooks/use-toast';
import { format, parseISO } from 'date-fns';

type StatusFilter = 'all' | 'pending' | 'accepted' | 'refused';

interface Request {
  id: string;
  clientId: string;
  date: string;
  schedule: string;
  price: string;
  status: 'pendente' | 'aceito' | 'recusado';
}

const Home = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<StatusFilter>('all');
  const [requests, setRequests] = useState<Request[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      const userId = localStorage.getItem('id');
      if (!userId) {
        toast({
          title: "Erro",
          description: "Usuário não autenticado.",
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }

      const response = await apiRequest(`/api/schedule-requests/by-client/${userId}`, 'GET');
      
      if (response.error) {
        toast({
          title: "Erro",
          description: response.message,
          variant: "destructive",
        });
      } else if (response.data && Array.isArray(response.data)) {
        // Map backend response to frontend format
        const mappedRequests: Request[] = response.data.map((item: any) => ({
          id: item.id.toString(),
          clientId: item.clientId?.toString() || '',
          date: format(parseISO(item.startDate), 'dd/MM/yyyy'),
          schedule: item.interval,
          price: item.price,
          status: item.status,
        }));
        setRequests(mappedRequests);
      }
      
      setIsLoading(false);
    };

    fetchRequests();
  }, []);

  const filteredRequests = requests.filter((request) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'pending') return request.status === 'pendente';
    if (activeFilter === 'accepted') return request.status === 'aceito';
    if (activeFilter === 'refused') return request.status === 'recusado';
    return true;
  });

  const filters = [
    { id: 'all', label: 'Todos' },
    { id: 'pending', label: 'Pendente' },
    { id: 'accepted', label: 'Aceito' },
    { id: 'refused', label: 'Recusado' },
  ];

  return (
    <main className="min-h-screen bg-[rgba(244,255,255,1)]">
      <div className="flex max-w-[480px] w-full flex-col mx-auto px-[21px] py-[32px]">
        <h1 className="text-[rgba(52,45,80,1)] text-[32px] font-bold mb-6 text-center">
          Agendamentos
        </h1>

        {/* Horizontal scrollable filter tags */}
        <div className="mb-6">
          <ScrollableWithArrows>
            <div className="flex gap-3 pb-2 min-w-max">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id as StatusFilter)}
                  className={`px-6 py-3 rounded-[12px] font-semibold text-base transition-all duration-200 flex-shrink-0 ${
                    activeFilter === filter.id
                      ? 'bg-sky-400 text-white shadow-[0px_4px_10px_rgba(83,21,119,0.15)]'
                      : 'bg-white text-[rgba(105,101,121,1)] border-2 border-[rgba(52,45,80,0.1)]'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </ScrollableWithArrows>
        </div>

        {/* Request cards list */}
        <div className="flex flex-col gap-4 mb-24">
          {isLoading ? (
            <p className="text-center text-[rgba(105,101,121,1)]">Carregando...</p>
          ) : filteredRequests.length === 0 ? (
            <p className="text-center text-[rgba(105,101,121,1)]">Nenhum agendamento encontrado.</p>
          ) : (
            filteredRequests.map((request) => (
              <RequestCard key={request.id} request={request} />
            ))
          )}
        </div>

        {/* Floating create button */}
        <button
          onClick={() => navigate('/create-request')}
          className="fixed bottom-8 right-6 bg-sky-400 text-white rounded-full w-14 h-14 shadow-[0px_10px_20px_rgba(83,21,119,0.25)] flex items-center justify-center transition-all duration-200 hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </main>
  );
};

export default Home;
