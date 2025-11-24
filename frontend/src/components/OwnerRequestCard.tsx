import React, { useState } from 'react';
import { Clock, Check, X, Calendar, Ban, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Request {
  id: string;
  date: string;
  schedule: string;
  price: string;
  status: 'pendente' | 'aceito' | 'recusado';
  clientUsername: string;
  clientName: string;
  clientPhone: string;
}

interface OwnerRequestCardProps {
  request: Request;
  onAccept: (id: string) => void;
  onRefuse: (id: string) => void;
  onReschedule: (id: string) => void;
  onCancel: (id: string) => void;
}

export const OwnerRequestCard = ({ request, onAccept, onRefuse, onReschedule, onCancel }: OwnerRequestCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'pendente':
        return {
          bg: 'bg-amber-100',
          text: 'text-amber-700',
          label: 'pendente',
        };
      case 'aceito':
        return {
          bg: 'bg-emerald-100',
          text: 'text-emerald-700',
          label: 'aceito',
        };
      case 'recusado':
        return {
          bg: 'bg-red-100',
          text: 'text-red-700',
          label: 'recusado',
        };
      default:
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-700',
          label: status,
        };
    }
  };

  const statusStyle = getStatusStyles(request.status);

  const handleAction = (action: () => void) => {
    action();
    setIsExpanded(false);
  };

  return (
    <div>
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-white rounded-[16px] p-5 shadow-[0px_4px_12px_rgba(52,45,80,0.08)] border border-[rgba(52,45,80,0.06)] transition-all duration-200 hover:shadow-[0px_6px_16px_rgba(52,45,80,0.12)] cursor-pointer"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-sky-400 flex-shrink-0" />
            <span className="text-[rgba(52,45,80,1)] font-semibold text-lg">
              {request.date}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`${statusStyle.bg} ${statusStyle.text} px-4 py-1.5 rounded-full text-sm font-semibold`}
            >
              {statusStyle.label}
            </span>
            <ChevronDown 
              className={`w-5 h-5 text-[rgba(105,101,121,1)] transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[rgba(105,101,121,1)] text-base">
            {request.schedule}
          </p>
          <p className="text-[rgba(52,45,80,1)] font-bold text-xl">
            {request.price}
          </p>
        </div>
      </div>

      {isExpanded && (
        <div className="bg-white rounded-[16px] shadow-[0px_4px_12px_rgba(52,45,80,0.08)] border border-[rgba(52,45,80,0.06)] mt-2 animate-in slide-in-from-top-2 duration-200 divide-y divide-[rgba(52,45,80,0.06)]">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleAction(() => onAccept(request.id));
            }}
            className="w-full justify-start gap-3 text-[rgba(52,45,80,1)] hover:bg-gray-50 h-12 text-base font-semibold rounded-t-[16px] rounded-b-none"
            variant="ghost"
          >
            <Check className="h-5 w-5" />
            Aceitar
          </Button>
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleAction(() => onRefuse(request.id));
            }}
            className="w-full justify-start gap-3 text-[rgba(52,45,80,1)] hover:bg-gray-50 h-12 text-base font-semibold rounded-none"
            variant="ghost"
          >
            <X className="h-5 w-5" />
            Recusar
          </Button>
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleAction(() => onReschedule(request.id));
            }}
            className="w-full justify-start gap-3 text-[rgba(52,45,80,1)] hover:bg-gray-50 h-12 text-base font-semibold rounded-none"
            variant="ghost"
          >
            <Calendar className="h-5 w-5" />
            Reagendar
          </Button>
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleAction(() => onCancel(request.id));
            }}
            className="w-full justify-start gap-3 text-[rgba(52,45,80,1)] hover:bg-gray-50 h-12 text-base font-semibold rounded-b-[16px] rounded-t-none"
            variant="ghost"
          >
            <Ban className="h-5 w-5" />
            Cancelar
          </Button>
        </div>
      )}
    </div>
  );
};
