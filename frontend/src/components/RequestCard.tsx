import React from 'react';
import { Clock } from 'lucide-react';

interface Request {
  id: string;
  date: string;
  schedule: string;
  price: string;
  status: 'pendente' | 'aceito' | 'recusado';
}

interface RequestCardProps {
  request: Request;
}

export const RequestCard = ({ request }: RequestCardProps) => {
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

  return (
    <div className="bg-white rounded-[16px] p-5 shadow-[0px_4px_12px_rgba(52,45,80,0.08)] border border-[rgba(52,45,80,0.06)] transition-all duration-200 hover:shadow-[0px_6px_16px_rgba(52,45,80,0.12)]">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-sky-400" />
          <span className="text-[rgba(52,45,80,1)] font-semibold text-lg">
            {request.date}
          </span>
        </div>
        <span
          className={`${statusStyle.bg} ${statusStyle.text} px-4 py-1.5 rounded-full text-sm font-semibold`}
        >
          {statusStyle.label}
        </span>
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
  );
};
