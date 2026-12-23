
import React, { useState } from 'react';
import Card from '../shared/Card';
import { MOCK_RISKS, MOCK_ASSETS, MOCK_ALL_CONTROLS } from '../../constants';
import NewRiskForm from './NewRiskForm';
import { Risk } from '../../types';
import { EditIcon } from '../icons/Icons';

interface ControlEditorProps {
    risk: Risk;
    onSave: (riskId: string, newControlIds: string[]) => void;
    onCancel: () => void;
}

const ControlEditor: React.FC<ControlEditorProps> = ({ risk, onSave, onCancel }) => {
    const [selectedControls, setSelectedControls] = useState<string[]>(risk.appliedControlIds);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredControls = MOCK_ALL_CONTROLS.filter(control => 
        control.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        control.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleToggleControl = (controlId: string) => {
        setSelectedControls(prev =>
            prev.includes(controlId)
                ? prev.filter(id => id !== controlId)
                : [...prev, controlId]
        );
    };

    const handleSave = () => {
        onSave(risk.id, selectedControls);
    };

    return (
        <div className="p-2">
            <h4 className="font-semibold text-sm mb-2 text-gray-700">Editando Controles para {risk.id}</h4>
            <div className="mb-2">
                <input
                    type="text"
                    placeholder="Buscar controles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                />
            </div>
            <div className="max-h-48 overflow-y-auto border rounded-md p-2 bg-white mb-2">
                {filteredControls.length > 0 ? filteredControls.map(control => (
                    <div key={control.id} className="flex items-center p-1 hover:bg-gray-100 rounded">
                        <input
                            id={`edit-control-${risk.id}-${control.id}`}
                            type="checkbox"
                            value={control.id}
                            checked={selectedControls.includes(control.id)}
                            onChange={() => handleToggleControl(control.id)}
                            className="h-4 w-4 text-accent border-gray-300 rounded focus:ring-accent"
                        />
                        <label htmlFor={`edit-control-${risk.id}-${control.id}`} className="ml-2 text-sm text-gray-700 cursor-pointer">
                            <strong>{control.id}</strong> - {control.name}
                        </label>
                    </div>
                )) : <p className="text-sm text-gray-500 text-center p-2">No se encontraron controles.</p>}
            </div>
            <div className="flex justify-end space-x-2">
                <button onClick={onCancel} className="bg-gray-200 text-gray-800 px-3 py-1 rounded-md text-sm hover:bg-gray-300 transition-colors">Cancelar</button>
                <button onClick={handleSave} className="bg-primary text-white px-3 py-1 rounded-md text-sm hover:bg-secondary transition-colors">Guardar</button>
            </div>
        </div>
    );
};


const RiskAnalysis: React.FC = () => {
  const [risks, setRisks] = useState<Risk[]>(MOCK_RISKS);
  const [showNewRiskForm, setShowNewRiskForm] = useState(false);
  const [editingRiskId, setEditingRiskId] = useState<string | null>(null);

  const getAssetName = (assetId: string) => MOCK_ASSETS.find(a => a.id === assetId)?.name ?? 'Desconocido';
  const getControlName = (controlId: string) => MOCK_ALL_CONTROLS.find(c => c.id === controlId)?.id ?? 'Desconocido';

  const calculateRiskLevel = (impact: number, probability: number) => impact * probability;

  const calculateResidualRisk = (intrinsicImpact: number, intrinsicProbability: number, appliedControlIds: string[]) => {
    const totalImpactReduction = appliedControlIds.reduce((sum, controlId) => {
        const control = MOCK_ALL_CONTROLS.find(c => c.id === controlId);
        return sum + (control?.impactReduction ?? 0);
    }, 0);

    const totalProbabilityReduction = appliedControlIds.reduce((sum, controlId) => {
        const control = MOCK_ALL_CONTROLS.find(c => c.id === controlId);
        return sum + (control?.probabilityReduction ?? 0);
    }, 0);

    const residualImpact = Math.max(1, intrinsicImpact - totalImpactReduction);
    const residualProbability = Math.max(1, intrinsicProbability - totalProbabilityReduction);
    return { residualImpact, residualProbability };
  };

  const getRiskColor = (level: number) => {
    if (level >= 9) return 'bg-red-500 text-white';
    if (level >= 4) return 'bg-yellow-400 text-gray-800';
    return 'bg-green-500 text-white';
  };

  const handleAddRisk = (newRiskData: Omit<Risk, 'id' | 'residualImpact' | 'residualProbability'>) => {
     const { residualImpact, residualProbability } = calculateResidualRisk(
        newRiskData.intrinsicImpact,
        newRiskData.intrinsicProbability,
        newRiskData.appliedControlIds
    );

    const newRisk: Risk = {
        ...newRiskData,
        id: `RISK-${Date.now()}`,
        residualImpact,
        residualProbability,
    };
    setRisks(prevRisks => [...prevRisks, newRisk]);
    setShowNewRiskForm(false);
  };

  const handleUpdateControls = (riskId: string, newControlIds: string[]) => {
    setRisks(prevRisks => {
        return prevRisks.map(risk => {
            if (risk.id === riskId) {
                const { residualImpact, residualProbability } = calculateResidualRisk(
                    risk.intrinsicImpact,
                    risk.intrinsicProbability,
                    newControlIds
                );
                return {
                    ...risk,
                    appliedControlIds: newControlIds,
                    residualImpact,
                    residualProbability,
                };
            }
            return risk;
        });
    });
    setEditingRiskId(null);
  };

  return (
    <div className="p-8">
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-text-main">Análisis de Riesgos (Fase II)</h2>
          {!showNewRiskForm && (
            <button
              onClick={() => setShowNewRiskForm(true)}
              className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-colors"
            >
              + Nuevo Riesgo
            </button>
          )}
        </div>

        {showNewRiskForm ? (
          <NewRiskForm onClose={() => setShowNewRiskForm(false)} onSave={handleAddRisk} />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Activo</th>
                  <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Amenaza</th>
                  <th className="p-3 text-center text-sm font-semibold text-gray-600 uppercase tracking-wider">R. Intrínseco</th>
                  <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Tratamiento</th>
                  <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Controles Aplicados</th>
                  <th className="p-3 text-center text-sm font-semibold text-gray-600 uppercase tracking-wider">R. Residual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {risks.map(risk => {
                  const intrinsicLevel = calculateRiskLevel(risk.intrinsicImpact, risk.intrinsicProbability);
                  const residualLevel = calculateRiskLevel(risk.residualImpact, risk.residualProbability);
                  const isEditing = editingRiskId === risk.id;
                  
                  return (
                    <tr key={risk.id} className={`transition-colors duration-200 ${isEditing ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
                      <td className="p-3 whitespace-nowrap text-sm font-medium text-gray-900">{getAssetName(risk.assetId)}</td>
                      <td className="p-3 text-sm text-gray-700 max-w-xs truncate" title={risk.threat}>{risk.threat}</td>
                      <td className="p-3 whitespace-nowrap text-sm text-center">
                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${getRiskColor(intrinsicLevel)}`}>
                          {intrinsicLevel}
                        </span>
                      </td>
                      <td className="p-3 whitespace-nowrap text-sm text-gray-500">{risk.treatmentAction}</td>
                      { isEditing ? (
                        <td className="p-1" colSpan={2}>
                           <ControlEditor risk={risk} onSave={handleUpdateControls} onCancel={() => setEditingRiskId(null)} />
                        </td>
                      ) : (
                        <>
                          <td className="p-3 text-sm text-gray-500 max-w-sm relative group">
                            <div className="flex flex-wrap gap-1">
                                {risk.appliedControlIds.length > 0
                                  ? risk.appliedControlIds.map(id => <span key={id} className="text-xs bg-gray-200 text-gray-800 font-medium rounded-full px-2 py-1">{getControlName(id)}</span>)
                                  : <span className="text-gray-400 italic text-xs">Ninguno</span>}
                            </div>
                            <button 
                                onClick={() => setEditingRiskId(risk.id)} 
                                className="absolute top-1/2 right-2 -translate-y-1/2 text-gray-400 hover:text-primary opacity-0 group-hover:opacity-100 transition-all duration-200 p-1 bg-gray-100 rounded-full"
                                aria-label="Editar controles"
                            >
                                <EditIcon className="h-4 w-4" />
                            </button>
                          </td>
                          <td className="p-3 whitespace-nowrap text-sm text-center">
                            <span className={`px-3 py-1 text-xs font-bold rounded-full ${getRiskColor(residualLevel)}`}>
                              {residualLevel}
                            </span>
                          </td>
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

export default RiskAnalysis;