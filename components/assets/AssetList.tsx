
import React, { useState, useMemo } from 'react';
import Card from '../shared/Card';
import { MOCK_ASSETS } from '../../constants';
import { Asset } from '../../types';
import { ChevronUpIcon, ChevronDownIcon } from '../icons/Icons';

// FIX: Redefine SortKey to only include keys for properties with primitive, sortable values.
// This excludes the 'valuation' property, which is an object and cannot be sorted directly, resolving the TypeScript error.
type SortKey = 'id' | 'name' | 'group' | 'owner' | 'totalValue';
type SortDirection = 'asc' | 'desc';

const AssetList: React.FC = () => {
  const [filter, setFilter] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortDirection }>({ key: 'id', direction: 'asc' });

  const sortedAssets = useMemo(() => {
    let sortableAssets = [...MOCK_ASSETS];
    if (sortConfig.key) {
      sortableAssets.sort((a, b) => {
        // FIX: The sorting logic is simplified now that SortKey is guaranteed to be a key for a comparable property.
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableAssets;
  }, [sortConfig]);
  
  const filteredAssets = sortedAssets.filter(asset =>
    asset.name.toLowerCase().includes(filter.toLowerCase()) ||
    asset.group.toLowerCase().includes(filter.toLowerCase()) ||
    asset.owner.toLowerCase().includes(filter.toLowerCase())
  );

  const requestSort = (key: SortKey) => {
    let direction: SortDirection = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: SortKey) => {
    if (sortConfig.key !== key) return null;
    if (sortConfig.direction === 'asc') return <ChevronUpIcon className="h-4 w-4 inline ml-1" />;
    return <ChevronDownIcon className="h-4 w-4 inline ml-1" />;
  };
  
  const renderHeader = (label: string, key: SortKey) => (
    <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider cursor-pointer" onClick={() => requestSort(key)}>
        {label} {getSortIcon(key)}
    </th>
  )

  return (
    <div className="p-8">
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-text-main">Inventario de Activos</h2>
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Filtrar activos..."
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
            <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-colors">
              + Nuevo Activo
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-50">
              <tr>
                {renderHeader('ID', 'id')}
                {renderHeader('Nombre del Activo', 'name')}
                {renderHeader('Grupo', 'group')}
                {renderHeader('Propietario', 'owner')}
                {renderHeader('Valor Total', 'totalValue')}
                <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Pasa a Fase II</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredAssets.map(asset => (
                <tr key={asset.id} className="hover:bg-gray-50">
                  <td className="p-3 whitespace-nowrap text-sm font-medium text-gray-900">{asset.id}</td>
                  <td className="p-3 whitespace-nowrap text-sm text-gray-700">{asset.name}</td>
                  <td className="p-3 whitespace-nowrap text-sm text-gray-500">{asset.group}</td>
                  <td className="p-3 whitespace-nowrap text-sm text-gray-500">{asset.owner}</td>
                  <td className="p-3 whitespace-nowrap text-sm font-semibold text-gray-800">{asset.totalValue}</td>
                  <td className="p-3 whitespace-nowrap text-sm">
                    {asset.passesToPhaseII ? (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                        Sí
                      </span>
                    ) : (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        No
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default AssetList;
