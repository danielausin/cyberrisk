
import React, { useState, useEffect } from 'react';
import { Control } from '../../types';
import { CloseIcon } from '../icons/Icons';

interface ControlFormModalProps {
    control: Control | null;
    onSave: (control: Control) => void;
    onClose: () => void;
}

const ControlFormModal: React.FC<ControlFormModalProps> = ({ control, onSave, onClose }) => {
    const [formData, setFormData] = useState<Control>({
        id: '',
        name: '',
        framework: 'ISO 27002',
        description: '',
        impactReduction: 0,
        probabilityReduction: 0,
    });

    useEffect(() => {
        if (control) {
            setFormData(control);
        } else {
             setFormData({
                id: `CTRL-${Date.now()}`,
                name: '',
                framework: 'ISO 27002',
                description: '',
                impactReduction: 0,
                probabilityReduction: 0,
            });
        }
    }, [control]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const numValue = (name === 'impactReduction' || name === 'probabilityReduction') ? parseInt(value, 10) : value;
        setFormData(prev => ({ ...prev, [name]: numValue }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl transform transition-all">
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <div className="flex justify-between items-center border-b pb-3 mb-4">
                            <h3 className="text-xl font-semibold text-text-main">{control ? 'Editar Control' : 'Añadir Nuevo Control'}</h3>
                            <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">
                                <CloseIcon className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label htmlFor="id" className="block text-sm font-medium text-gray-700">ID del Control</label>
                                <input type="text" name="id" id="id" value={formData.id} onChange={handleChange}
                                       className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md bg-gray-100"
                                       readOnly disabled/>
                            </div>

                             <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nombre</label>
                                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required
                                       className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"/>
                            </div>

                            <div>
                                <label htmlFor="framework" className="block text-sm font-medium text-gray-700">Framework</label>
                                <select name="framework" id="framework" value={formData.framework} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-accent focus:border-accent sm:text-sm rounded-md">
                                    <option>ISO 27002</option>
                                    <option>ENS</option>
                                </select>
                            </div>
                            
                            <div>
                                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Descripción</label>
                                <textarea name="description" id="description" value={formData.description} onChange={handleChange} rows={3} required
                                          className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"></textarea>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="impactReduction" className="block text-sm font-medium text-gray-700">Reducción de Impacto (0-4)</label>
                                    <input type="number" name="impactReduction" id="impactReduction" value={formData.impactReduction} onChange={handleChange} min="0" max="4"
                                           className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"/>
                                </div>
                                <div>
                                    <label htmlFor="probabilityReduction" className="block text-sm font-medium text-gray-700">Reducción de Probabilidad (0-4)</label>
                                    <input type="number" name="probabilityReduction" id="probabilityReduction" value={formData.probabilityReduction} onChange={handleChange} min="0" max="4"
                                           className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"/>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 px-6 py-3 flex justify-end space-x-2 rounded-b-lg">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors">
                            Cancelar
                        </button>
                        <button type="submit" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-secondary transition-colors">
                            Guardar Cambios
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ControlFormModal;
