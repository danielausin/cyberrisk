import React, { useState } from 'react';
import { MOCK_ASSETS, MOCK_ALL_CONTROLS } from '../../constants';
import { Risk } from '../../types';

interface NewRiskFormProps {
    onClose: () => void;
    onSave: (newRisk: Omit<Risk, 'id' | 'residualImpact' | 'residualProbability'>) => void;
}

const NewRiskForm: React.FC<NewRiskFormProps> = ({ onClose, onSave }) => {
    const [assetId, setAssetId] = useState(MOCK_ASSETS[0]?.id || '');
    const [threat, setThreat] = useState('');
    const [intrinsicImpact, setIntrinsicImpact] = useState(1);
    const [intrinsicProbability, setIntrinsicProbability] = useState(1);
    const [treatmentAction, setTreatmentAction] = useState('Mitigar');
    const [appliedControlIds, setAppliedControlIds] = useState<string[]>([]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            assetId,
            threat,
            intrinsicImpact,
            intrinsicProbability,
            treatmentAction,
            appliedControlIds,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg bg-gray-50">
            <h3 className="text-lg font-semibold text-text-main mb-4 border-b pb-2">Añadir Nuevo Riesgo</h3>
            
            <div>
                <label htmlFor="asset" className="block text-sm font-medium text-gray-700">Activo Afectado</label>
                <select id="asset" value={assetId} onChange={e => setAssetId(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-accent focus:border-accent sm:text-sm rounded-md">
                    {MOCK_ASSETS.map(asset => (
                        <option key={asset.id} value={asset.id}>{asset.name}</option>
                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="threat" className="block text-sm font-medium text-gray-700">Amenaza</label>
                <input type="text" id="threat" value={threat} onChange={e => setThreat(e.target.value)} required className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"/>
            </div>

            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label htmlFor="intrinsicImpact" className="block text-sm font-medium text-gray-700">Impacto Intrínseco (1-4)</label>
                    <input type="number" id="intrinsicImpact" value={intrinsicImpact} onChange={e => setIntrinsicImpact(parseInt(e.target.value, 10))} min="1" max="4" className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"/>
                </div>
                <div>
                    <label htmlFor="intrinsicProbability" className="block text-sm font-medium text-gray-700">Probabilidad Intrínseca (1-4)</label>
                    <input type="number" id="intrinsicProbability" value={intrinsicProbability} onChange={e => setIntrinsicProbability(parseInt(e.target.value, 10))} min="1" max="4" className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"/>
                </div>
            </div>

             <div>
                <label htmlFor="treatmentAction" className="block text-sm font-medium text-gray-700">Acción de Tratamiento</label>
                <select id="treatmentAction" value={treatmentAction} onChange={e => setTreatmentAction(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-accent focus:border-accent sm:text-sm rounded-md">
                    <option>Mitigar</option>
                    <option>Aceptar</option>
                    <option>Transferir</option>
                    <option>Evitar</option>
                </select>
            </div>

             <div>
                <label className="block text-sm font-medium text-gray-700">Controles a Aplicar</label>
                 <div className="mt-2 max-h-40 overflow-y-auto border rounded-md p-2 bg-white">
                     {MOCK_ALL_CONTROLS.map(control => (
                         <div key={control.id} className="flex items-center">
                             <input
                                id={`control-${control.id}`}
                                type="checkbox"
                                value={control.id}
                                checked={appliedControlIds.includes(control.id)}
                                onChange={(e) => {
                                    if (e.target.checked) {
                                        setAppliedControlIds(prev => [...prev, control.id]);
                                    } else {
                                        setAppliedControlIds(prev => prev.filter(id => id !== control.id));
                                    }
                                }}
                                className="h-4 w-4 text-accent border-gray-300 rounded focus:ring-accent"
                             />
                             <label htmlFor={`control-${control.id}`} className="ml-2 text-sm text-gray-700">{control.id} - {control.name}</label>
                         </div>
                     ))}
                 </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
                <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors">
                    Cancelar
                </button>
                <button type="submit" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-colors">
                    Guardar Riesgo
                </button>
            </div>
        </form>
    );
};

export default NewRiskForm;