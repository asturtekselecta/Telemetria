import React, { useState } from 'react';
import { Camera, Save, Trash2, Plus, MapPin, Hash, FileText, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import { LocationEntry, TelemetryItem } from '../types';
import { Button } from './Button';
import { CameraCapture } from './CameraCapture';

interface NewLocationProps {
  onSave: (entry: LocationEntry) => void;
  onCancel: () => void;
}

export const NewLocation: React.FC<NewLocationProps> = ({ onSave, onCancel }) => {
  const [locationName, setLocationName] = useState('');
  const [googleMapsLink, setGoogleMapsLink] = useState('');
  
  // Start with one empty item
  const [items, setItems] = useState<TelemetryItem[]>([
    { id: crypto.randomUUID(), idsm: '', description: '', photo: null }
  ]);
  
  const [activeCameraIndex, setActiveCameraIndex] = useState<number | null>(null);

  const handleAddItem = () => {
    if (items.length >= 5) return;
    setItems(prev => [
      ...prev,
      { id: crypto.randomUUID(), idsm: '', description: '', photo: null }
    ]);
  };

  const handleRemoveItem = (index: number) => {
    if (items.length <= 1) {
      // If it's the last one, just clear it instead of removing
      const newItems = [...items];
      newItems[0] = { id: crypto.randomUUID(), idsm: '', description: '', photo: null };
      setItems(newItems);
      return;
    }
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof TelemetryItem, value: string | null) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const handleCapture = (photoBase64: string) => {
    if (activeCameraIndex !== null) {
      updateItem(activeCameraIndex, 'photo', photoBase64);
      setActiveCameraIndex(null);
    }
  };

  const handleSave = () => {
    if (!locationName.trim()) {
      alert("Por favor escribe el nombre de la ubicación.");
      return;
    }

    // Validate that at least one item has some data
    const hasData = items.some(item => item.idsm.trim() || item.description.trim() || item.photo);
    if (!hasData) {
      alert("Añade al menos un detalle (IDSM, Descripción o Foto) a la ubicación.");
      return;
    }

    const newEntry: LocationEntry = {
      id: crypto.randomUUID(),
      locationName,
      googleMapsLink: googleMapsLink.trim(),
      items,
      timestamp: Date.now(),
    };

    onSave(newEntry);
  };

  return (
    <div className="max-w-3xl mx-auto w-full p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-brand-surface rounded-2xl p-6 shadow-xl border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-slate-700 pb-4">
          Nueva Ficha
        </h2>

        <div className="space-y-8">
          {/* Main Location Name */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                <MapPin size={16} className="text-brand-primary" />
                NOMBRE DE LA UBICACIÓN
              </label>
              <input
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="Ej: Nave Industrial A - Zona Norte"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all text-lg"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                <LinkIcon size={16} className="text-green-500" />
                ENLACE GOOGLE MAPS (Opcional)
              </label>
              <input
                type="url"
                value={googleMapsLink}
                onChange={(e) => setGoogleMapsLink(e.target.value)}
                placeholder="Pega aquí el enlace (https://maps.google.com/...)"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm font-mono"
              />
            </div>
          </div>

          {/* Items List */}
          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                Puntos de Telemetría ({items.length}/5)
              </label>
            </div>

            {items.map((item, index) => (
              <div key={item.id} className="bg-slate-900/50 rounded-xl border border-slate-700 overflow-hidden">
                <div className="bg-slate-800/50 px-4 py-2 flex justify-between items-center border-b border-slate-700">
                  <span className="text-xs font-bold text-brand-accent uppercase">Punto #{index + 1}</span>
                  {items.length > 1 && (
                    <button 
                      onClick={() => handleRemoveItem(index)}
                      className="text-slate-500 hover:text-red-400 transition-colors"
                      title="Eliminar punto"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
                
                <div className="p-4 flex flex-col md:flex-row gap-6">
                  {/* Left: Photo */}
                  <div className="flex-shrink-0">
                    <div className="w-full md:w-32 aspect-square rounded-lg border-2 border-dashed border-slate-700 bg-slate-800 flex flex-col items-center justify-center overflow-hidden relative group">
                      {item.photo ? (
                        <>
                          <img src={item.photo} alt="Evidencia" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <button 
                              onClick={() => setActiveCameraIndex(index)}
                              className="p-1.5 bg-blue-500 rounded-full text-white hover:bg-blue-600"
                              title="Cambiar foto"
                            >
                              <Camera size={14} />
                            </button>
                            <button 
                              onClick={() => updateItem(index, 'photo', null)}
                              className="p-1.5 bg-red-500 rounded-full text-white hover:bg-red-600"
                              title="Borrar foto"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </>
                      ) : (
                        <button 
                          onClick={() => setActiveCameraIndex(index)}
                          className="w-full h-full flex flex-col items-center justify-center text-slate-500 hover:text-white hover:bg-slate-700 transition-colors gap-1"
                        >
                          <Camera size={24} />
                          <span className="text-[10px] uppercase font-bold">Capturar</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Right: Inputs */}
                  <div className="flex-1 space-y-4">
                    <div className="space-y-1">
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                        <Hash size={12} className="text-brand-accent" /> IDSM
                      </label>
                      <input
                        type="text"
                        value={item.idsm}
                        onChange={(e) => updateItem(index, 'idsm', e.target.value)}
                        placeholder="ID del dispositivo"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-brand-accent transition-all"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                        <FileText size={12} className="text-brand-primary" /> DESCRIPCIÓN
                      </label>
                      <textarea
                        value={item.description}
                        onChange={(e) => updateItem(index, 'description', e.target.value)}
                        placeholder="Descripción o notas del punto..."
                        rows={2}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-brand-primary transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {items.length < 5 && (
              <button
                onClick={handleAddItem}
                className="w-full py-4 rounded-xl border-2 border-dashed border-slate-700 text-slate-500 hover:text-white hover:border-brand-primary hover:bg-slate-800/50 transition-all flex items-center justify-center gap-2 font-semibold"
              >
                <Plus size={20} />
                Añadir otro punto de telemetría
              </button>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-6 border-t border-slate-700">
            <Button onClick={handleSave} fullWidth icon={<Save size={20}/>}>
              GRABAR FICHA
            </Button>
          </div>
        </div>
      </div>

      {activeCameraIndex !== null && (
        <CameraCapture 
          onCapture={handleCapture} 
          onClose={() => setActiveCameraIndex(null)} 
        />
      )}
    </div>
  );
};