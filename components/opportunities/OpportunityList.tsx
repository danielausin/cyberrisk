
import React from 'react';
import Card from '../shared/Card';
import { MOCK_OPPORTUNITIES } from '../../constants';
import { OpportunityStatus } from '../../types';

const OpportunityList: React.FC = () => {
    const getStatusBadge = (status: OpportunityStatus) => {
        switch (status) {
            case OpportunityStatus.InProgress:
                return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">En Progreso</span>;
            case OpportunityStatus.Closed:
                return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Cerrada</span>;
            default:
                return null;
        }
    };

    const getViabilityBadge = (viability: 'Alta' | 'Media' | 'Baja') => {
        switch (viability) {
            case 'Alta':
                return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">Alta</span>;
            case 'Media':
                return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">Media</span>;
            case 'Baja':
                 return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Baja</span>;
            default:
                return null;
        }
    };

  return (
    <div className="p-8">
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-text-main">Gestión de Oportunidades</h2>
           <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-colors">
              + Nueva Oportunidad
            </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">ID</th>
                <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Oportunidad</th>
                <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Viabilidad</th>
                <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Responsable</th>
                <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Fecha Prevista</th>
                <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {MOCK_OPPORTUNITIES.map(opp => (
                <tr key={opp.id} className="hover:bg-gray-50">
                  <td className="p-3 whitespace-nowrap text-sm font-medium text-gray-900">{opp.id}</td>
                  <td className="p-3 text-sm text-gray-700">{opp.name}</td>
                  <td className="p-3 whitespace-nowrap text-sm text-gray-500">{getViabilityBadge(opp.viability)}</td>
                  <td className="p-3 whitespace-nowrap text-sm text-gray-500">{opp.owner}</td>
                  <td className="p-3 whitespace-nowrap text-sm text-gray-500">{opp.dueDate}</td>
                  <td className="p-3 whitespace-nowrap text-sm">{getStatusBadge(opp.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default OpportunityList;
