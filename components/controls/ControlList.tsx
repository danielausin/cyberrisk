
import React, { useState } from 'react';
import Card from '../shared/Card';
import { MOCK_ALL_CONTROLS } from '../../constants';
import { Control } from '../../types';
import { EditIcon, TrashIcon } from '../icons/Icons';
import ControlFormModal from './ControlFormModal';

const ControlList: React.FC = () => {
    const [controls, setControls] = useState<Control[]>(MOCK_ALL_CONTROLS);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingControl, setEditingControl] = useState<Control | null>(null);

    const handleAddNew = () => {
        setEditingControl(null);
        setIsModalOpen(true);
    };

    const handleEdit = (control: Control) => {
        setEditingControl(control);
        setIsModalOpen(true);
    };

    const handleDelete = (controlId: string) => {
        if (window.confirm(`¿Está seguro que desea eliminar el control ${controlId}?`)) {
            setControls(prev => prev.filter(c => c.id !== controlId));
        }
    };

    const handleSave = (controlData: Control) => {
        if (editingControl) {
            // Editing existing control
            setControls(prev => prev.map(c => c.id === controlData.id ? controlData : c));
        } else {
            // Adding new control
            setControls(prev => [...prev, controlData]);
        }
        setIsModalOpen(false);
        setEditingControl(null);
    };

    const getFrameworkBadge = (framework: 'ISO 27002' | 'ENS') => {
        const color = framework === 'ISO 27002' 
            ? 'bg-blue-100 text-blue-800' 
            : 'bg-green-100 text-green-800';
        return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${color}`}>{framework}</span>;
    };


    return (
        <div className="p-8">
            <Card>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-text-main">Gestión de Controles de Seguridad</h2>
                    <button onClick={handleAddNew} className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-colors">
                        + Nuevo Control
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">ID</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Nombre</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider">Framework</th>
                                <th className="p-3 text-center text-sm font-semibold text-gray-600 uppercase tracking-wider">R. Impacto</th>
                                <th className="p-3 text-center text-sm font-semibold text-gray-600 uppercase tracking-wider">R. Probabilidad</th>
                                <th className="p-3 text-center text-sm font-semibold text-gray-600 uppercase tracking-wider">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {controls.map(control => (
                                <tr key={control.id} className="hover:bg-gray-50">
                                    <td className="p-3 whitespace-nowrap text-sm font-medium text-gray-900">{control.id}</td>
                                    <td className="p-3 text-sm text-gray-700 max-w-sm truncate" title={control.name}>{control.name}</td>
                                    <td className="p-3 whitespace-nowrap text-sm">{getFrameworkBadge(control.framework)}</td>
                                    <td className="p-3 whitespace-nowrap text-sm text-center font-semibold">{control.impactReduction}</td>
                                    <td className="p-3 whitespace-nowrap text-sm text-center font-semibold">{control.probabilityReduction}</td>
                                    <td className="p-3 whitespace-nowrap text-sm text-center">
                                        <button onClick={() => handleEdit(control)} className="text-blue-600 hover:text-blue-900 mr-4" aria-label={`Editar ${control.id}`}>
                                            <EditIcon className="h-5 w-5" />
                                        </button>
                                        <button onClick={() => handleDelete(control.id)} className="text-red-600 hover:text-red-900" aria-label={`Eliminar ${control.id}`}>
                                            <TrashIcon className="h-5 w-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {isModalOpen && (
                <ControlFormModal
                    control={editingControl}
                    onSave={handleSave}
                    onClose={() => setIsModalOpen(false)}
                />
            )}
        </div>
    );
};

export default ControlList;
