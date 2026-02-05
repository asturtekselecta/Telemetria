import React, { useState } from 'react';
import { LocationEntry } from '../types';
import { Trash2, Calendar, MapPin, CheckSquare, Square, AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface DeleteListProps {
  locations: LocationEntry[];
  onDelete: (ids: string[]) => void;
  onCancel: () => void;
}

export const DeleteList: React.FC<DeleteListProps> = ({ locations, onDelete, onCancel }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleSelection = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedIds.length === locations.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(locations.map(l => l.id));
    }
  };

  const handleConfirmDelete = () => {
    if (selectedIds.length === 0) return;
    
    if (window.confirm(`¿Estás seguro de que deseas borrar permanentemente ${selectedIds.length} ficha(s)?`)) {
      onDelete(selectedIds);
    }
  };

  if (locations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-500">
        <p className="text-lg">No hay datos para borrar.</p>
        <Button onClick={onCancel} variant="secondary" className="mt-4">Volver</Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 animate-in fade-in slide-in-from-bottom-2">
      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-500 rounded-lg text-white">
            <Trash2 size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Borrar Fichas</h2>
            <p className="text-red-300 text-sm">Selecciona las fichas que deseas eliminar.</p>
          </div>
        </div>
        <div className="text-right">
           <span className="text-2xl font-bold text-white">{selectedIds.length}</span>
           <span className="text-slate-400 text-sm block">Seleccionadas</span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <button 
          onClick={toggleAll}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-semibold"
        >
          {selectedIds.length === locations.length ? <CheckSquare size={18} className="text-brand-primary" /> : <Square size={18} />}
          {selectedIds.length === locations.length ? 'Deseleccionar todas' : 'Seleccionar todas'}
        </button>
      </div>

      <div className="grid gap-3 mb-8">
        {locations.map((loc) => {
          const isSelected = selectedIds.includes(loc.id);
          return (
            <div 
              key={loc.id} 
              onClick={() => toggleSelection(loc.id)}
              className={`relative p-4 rounded-xl border cursor-pointer transition-all flex items-center gap-4 group ${
                isSelected 
                  ? 'bg-red-500/10 border-red-500/50' 
                  : 'bg-brand-surface border-slate-700 hover:border-slate-500'
              }`}
            >
              <div className={`flex-shrink-0 text-slate-500 group-hover:text-white transition-colors ${isSelected ? 'text-red-500' : ''}`}>
                {isSelected ? <CheckSquare size={24} /> : <Square size={24} />}
              </div>

              <div className="flex-1 min-w-0">
                <h3 className={`font-bold text-lg truncate ${isSelected ? 'text-red-200' : 'text-white'}`}>
                  {loc.locationName}
                </h3>
                <div className="flex items-center gap-4 text-sm text-slate-400 mt-1">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {new Date(loc.timestamp).toLocaleDateString()}
                  </span>
                  <span className="bg-slate-800 px-2 py-0.5 rounded text-xs">
                    {loc.items.length} puntos
                  </span>
                </div>
              </div>

              {/* Mini thumbnails preview */}
              <div className="hidden sm:flex -space-x-2">
                {loc.items.slice(0, 3).map((item, i) => item.photo && (
                  <div key={i} className="w-8 h-8 rounded-full border border-slate-800 overflow-hidden bg-slate-700">
                    <img src={item.photo} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="fixed bottom-0 left-0 w-full p-4 bg-brand-dark/90 backdrop-blur border-t border-slate-800 flex gap-4 justify-center md:static md:bg-transparent md:border-0 md:p-0">
        <Button onClick={onCancel} variant="secondary" className="flex-1 md:flex-none">
          CANCELAR
        </Button>
        <Button 
          onClick={handleConfirmDelete} 
          variant="danger" 
          disabled={selectedIds.length === 0}
          className="flex-1 md:flex-none"
          icon={<Trash2 size={20} />}
        >
          BORRAR SELECCIONADOS ({selectedIds.length})
        </Button>
      </div>
    </div>
  );
};
