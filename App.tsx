import React, { useState, useEffect } from 'react';
import { LayoutGrid, PlusCircle, Home as HomeIcon, Trash2, AlertTriangle, X } from 'lucide-react';
import { ViewState, LocationEntry } from './types';
import { Button } from './components/Button';
import { NewLocation } from './components/NewLocation';
import { LocationList } from './components/LocationList';
import { DeleteList } from './components/DeleteList';

const ADMIN_PIN = "1234";

type AppViewState = ViewState | 'DELETE_SELECTION';

const App: React.FC = () => {
  const [view, setView] = useState<AppViewState>('HOME');
  const [locations, setLocations] = useState<LocationEntry[]>([]);
  
  // Modal State
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Load data
  useEffect(() => {
    const saved = localStorage.getItem('mittal_locations_v2');
    if (saved) {
      try {
        setLocations(JSON.parse(saved));
      } catch (e) {
        console.error("Error loading saved locations", e);
      }
    }
  }, []);

  // Persistence
  useEffect(() => {
    localStorage.setItem('mittal_locations_v2', JSON.stringify(locations));
  }, [locations]);

  const handleSaveLocation = (entry: LocationEntry) => {
    setLocations(prev => [entry, ...prev]); 
    setView('LIST_ENTRIES');
  };

  const initiateDeleteProcess = () => {
    setPinInput('');
    setErrorMsg('');
    setShowPinModal(true);
  };

  const handleSubmitPin = () => {
    if (pinInput === ADMIN_PIN) {
      setShowPinModal(false);
      setView('DELETE_SELECTION');
    } else {
      setErrorMsg('Clave incorrecta');
      setPinInput('');
    }
  };

  const handleDeleteLocations = (idsToDelete: string[]) => {
    setLocations(prev => prev.filter(loc => !idsToDelete.includes(loc.id)));
    // Redirect to list view so user can see items are gone
    setView('LIST_ENTRIES');
  };

  const renderContent = () => {
    switch (view) {
      case 'HOME':
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-in zoom-in-95 duration-500">
            <div className="mb-12">
              <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent mb-4 tracking-tight">
                SELECTA TELEMETRIA
              </h1>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-400 tracking-widest mb-2">
                A MITTAL
              </h2>
            </div>
            
            <div className="flex flex-col gap-4 w-full max-w-lg">
              <Button 
                onClick={() => setView('NEW_ENTRY')} 
                fullWidth 
                className="h-16 text-lg"
                icon={<PlusCircle size={24} />}
              >
                NUEVA UBICACIÓN
              </Button>
              
              <Button 
                onClick={() => setView('LIST_ENTRIES')} 
                variant="secondary"
                fullWidth 
                className="h-16 text-lg"
                icon={<LayoutGrid size={24} />}
              >
                VER TODAS ({locations.length})
              </Button>

              <div className="pt-8 border-t border-slate-800 mt-4 flex flex-col items-center">
                 <button 
                  onClick={initiateDeleteProcess}
                  className="flex items-center gap-2 text-slate-500 hover:text-red-400 hover:bg-red-950/30 px-4 py-2 rounded-lg transition-all text-sm font-semibold"
                 >
                   <Trash2 size={16} />
                   Borrar Datos (Admin)
                 </button>
              </div>
            </div>
          </div>
        );
      
      case 'NEW_ENTRY':
        return (
          <NewLocation 
            onSave={handleSaveLocation} 
            onCancel={() => setView('HOME')} 
          />
        );

      case 'LIST_ENTRIES':
        return (
          <LocationList locations={locations} />
        );

      case 'DELETE_SELECTION':
        return (
          <DeleteList 
            locations={locations} 
            onDelete={handleDeleteLocations} 
            onCancel={() => setView('HOME')} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col font-sans selection:bg-brand-primary selection:text-white pb-10">
      
      {/* Navigation Header (Sticky) */}
      <header className="sticky top-0 z-40 bg-brand-dark/80 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('HOME')}>
            <div className="w-8 h-8 bg-gradient-to-tr from-brand-primary to-brand-accent rounded-lg"></div>
            <span className="font-bold text-white hidden sm:block">SELECTA</span>
          </div>

          <div className="flex items-center gap-2">
            {view !== 'HOME' && (
              <Button 
                variant="ghost" 
                onClick={() => setView('HOME')}
                className="!px-3"
                title="Ir al inicio"
              >
                <HomeIcon size={20} />
              </Button>
            )}
            
            {view === 'LIST_ENTRIES' && (
              <Button 
                variant="primary" 
                onClick={() => setView('NEW_ENTRY')}
                className="!px-4 !py-2 text-sm"
                icon={<PlusCircle size={16} />}
              >
                Nueva
              </Button>
            )}

             {view === 'NEW_ENTRY' && (
              <Button 
                variant="secondary" 
                onClick={() => setView('LIST_ENTRIES')}
                className="!px-4 !py-2 text-sm"
                icon={<LayoutGrid size={16} />}
              >
                Ver Todas
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col pt-6">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-600 text-xs">
        <p>&copy; {new Date().getFullYear()} SELECTA TELEMETRIA. Sistema de Gestión de Ubicaciones.</p>
      </footer>

      {/* Admin PIN Modal */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-brand-surface border border-slate-700 rounded-2xl p-6 w-full max-w-sm shadow-2xl relative">
            <button 
              onClick={() => setShowPinModal(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white"
            >
              <X size={20} />
            </button>
            
            <div className="flex flex-col items-center mb-6">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mb-4 text-brand-primary">
                <Trash2 size={24} className="text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-white">Modo Borrado</h3>
              <p className="text-slate-400 text-sm text-center mt-2">
                Introduce la clave para acceder a la gestión de borrado de fichas.
              </p>
            </div>

            <div className="space-y-4">
              <input
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Clave (ej: 1234)"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white text-center text-2xl tracking-widest placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                autoFocus
              />
              
              {errorMsg && (
                <div className="flex items-center gap-2 text-red-400 text-sm justify-center bg-red-400/10 p-2 rounded-lg">
                  <AlertTriangle size={14} />
                  {errorMsg}
                </div>
              )}

              <Button onClick={handleSubmitPin} fullWidth>
                ACCEDER
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;