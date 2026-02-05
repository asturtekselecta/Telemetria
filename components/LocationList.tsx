import React from 'react';
import { LocationEntry } from '../types';
import { MapPin, Hash, Calendar, Image as ImageIcon, FileText, ChevronRight, ExternalLink } from 'lucide-react';

interface LocationListProps {
  locations: LocationEntry[];
}

export const LocationList: React.FC<LocationListProps> = ({ locations }) => {
  if (locations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-500">
        <div className="bg-slate-800 p-4 rounded-full mb-4">
          <MapPin size={48} className="opacity-50" />
        </div>
        <p className="text-lg">No hay ubicaciones guardadas.</p>
        <p className="text-sm">Empieza creando una nueva ficha.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="text-brand-primary">TODAS</span> LAS FICHAS
        <span className="text-sm font-normal text-slate-500 bg-slate-800 px-2 py-1 rounded-full ml-2">
          {locations.length}
        </span>
      </h2>
      
      <div className="grid grid-cols-1 gap-6">
        {locations.map((loc) => (
          <div key={loc.id} className="bg-brand-surface rounded-xl overflow-hidden shadow-lg border border-slate-700 group">
            {/* Header of the Location Card */}
            <div className="p-4 bg-slate-800 border-b border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="p-2 bg-brand-primary/10 rounded-lg">
                  <MapPin size={24} className="text-brand-primary" />
                </div>
                <div>
                   <h3 className="font-bold text-xl text-white">
                    {loc.locationName}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-slate-400 mt-1">
                    <Calendar size={14} />
                    {new Date(loc.timestamp).toLocaleString()}
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">{loc.items.length} punto(s)</span>
                  </div>
                </div>
              </div>

              {/* Google Maps Link Button */}
              {loc.googleMapsLink && (
                <a 
                  href={loc.googleMapsLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-slate-900 hover:bg-brand-primary hover:text-white text-brand-primary border border-brand-primary/30 px-4 py-2 rounded-lg transition-all text-sm font-bold shrink-0 self-start sm:self-center"
                >
                  <MapPin size={16} />
                  Ver Mapa
                  <ExternalLink size={14} className="opacity-60" />
                </a>
              )}
            </div>

            {/* Items Grid inside the Location Card */}
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {loc.items.map((item, idx) => (
                <div key={item.id} className="bg-slate-900 rounded-lg border border-slate-800 overflow-hidden flex flex-col">
                  {/* Photo Area */}
                  <div className="aspect-video bg-black relative">
                    {item.photo ? (
                      <img 
                        src={item.photo} 
                        alt={`Punto ${idx + 1}`} 
                        className="w-full h-full object-cover" 
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-700">
                        <ImageIcon size={24} />
                      </div>
                    )}
                    <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur px-2 py-0.5 rounded text-[10px] font-bold text-slate-300 border border-slate-700">
                      #{idx + 1}
                    </div>
                  </div>

                  {/* Details Area */}
                  <div className="p-3 flex-1 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-brand-accent">
                      <Hash size={14} />
                      <span className="font-mono font-bold text-sm truncate" title={item.idsm}>
                        {item.idsm || 'N/A'}
                      </span>
                    </div>
                    
                    <div className="flex items-start gap-2 text-slate-400 flex-1">
                      <FileText size={14} className="mt-0.5 flex-shrink-0" />
                      <p className="text-xs line-clamp-3 leading-relaxed">
                        {item.description || <span className="italic opacity-50">Sin descripción</span>}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};