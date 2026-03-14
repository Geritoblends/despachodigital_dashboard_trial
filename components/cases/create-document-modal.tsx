"use client";

import React, { useState } from "react";
import { FilePlus, MessageSquare, FileText, Send, Loader2, ArrowLeft, CheckSquare } from "lucide-react";
import { ResponsiveModal } from "@/components/responsive-modal";
import { Button } from "@/components/ui/button";

type Mode = 'selection' | 'reactive' | 'active' | 'strategy-selection';

interface StrategySuggestion {
  id: string;
  title: string;
  description: string;
  mismatch_paragraph?: string;
  legal_basis: string;
}

const mockStrategies: StrategySuggestion[] = [
  {
    id: "1",
    title: "Prueba Ilícita - Detención Ilegal",
    description: "La detención del imputado no cumplió con los requisitos de flagrancia establecidos en el artículo 16 constitucional.",
    mismatch_paragraph: "El informe policial homologado señala que la detención ocurrió a las 14:00 hrs, pero el reporte al 911 fue a las 15:30 hrs.",
    legal_basis: "Art. 16 Constitución Política de los Estados Unidos Mexicanos; Art. 146 CNPP."
  },
  {
    id: "2",
    title: "Cadena de Custodia Rota",
    description: "No existe registro de la cadena de custodia del arma asegurada desde el momento del aseguramiento hasta su puesta a disposición.",
    mismatch_paragraph: "El formato de cadena de custodia carece de firma y hora de entrega al perito en balística.",
    legal_basis: "Art. 227 y 228 del Código Nacional de Procedimientos Penales."
  }
];

export function CreateDocumentModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>('selection');
  const [chatInput, setChatInput] = useState("");
  const [conversation, setConversation] = useState<{role: 'user' | 'assistant', text: string}[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [selectedStrategies, setSelectedStrategies] = useState<string[]>([]);

  // Reset state when opening
  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (!newOpen) {
      setTimeout(() => {
        setMode('selection');
        setChatInput("");
        setConversation([]);
        setSelectedStrategies([]);
      }, 300); // Reset after close animation
    }
  };

  const handleReactiveSelect = () => {
    // Mock selection of document -> go straight to strategies
    setMode('strategy-selection');
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const newMsg = { role: 'user' as const, text: chatInput };
    setConversation(prev => [...prev, newMsg]);
    setChatInput("");
    setIsThinking(true);

    // Simulate AI delay
    setTimeout(() => {
      setIsThinking(false);
      setConversation(prev => [...prev, { 
        role: 'assistant', 
        text: "He analizado el expediente y he encontrado algunas estrategias potenciales basadas en inconsistencias. Aquí están las sugerencias." 
      }]);
      // Small delay before showing strategies
      setTimeout(() => setMode('strategy-selection'), 1500);
    }, 1500);
  };

  const toggleStrategy = (id: string) => {
    setSelectedStrategies(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const renderContent = () => {
    switch (mode) {
      case 'selection':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
            <button 
              onClick={() => setMode('reactive')}
              className="flex flex-col items-center justify-center p-6 border rounded-xl hover:bg-muted/50 hover:border-blue-500/50 transition-colors text-center gap-3 h-40 group"
            >
              <FileText className="h-10 w-10 text-blue-500 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="font-semibold">Responder a Documento</h3>
                <p className="text-xs text-muted-foreground mt-1">Selecciona una notificación o acusación para generar una respuesta estratégica.</p>
              </div>
            </button>

            <button 
              onClick={() => setMode('active')}
              className="flex flex-col items-center justify-center p-6 border rounded-xl hover:bg-muted/50 hover:border-purple-500/50 transition-colors text-center gap-3 h-40 group"
            >
              <MessageSquare className="h-10 w-10 text-purple-500 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="font-semibold">Análisis Activo (IA)</h3>
                <p className="text-xs text-muted-foreground mt-1">Chat con el asistente para encontrar argumentos en el expediente actual.</p>
              </div>
            </button>
          </div>
        );

      case 'reactive':
        return (
          <div className="space-y-4 py-4 min-h-[300px]">
             <div className="flex items-center gap-2 mb-2 border-b pb-2">
                <Button variant="ghost" size="sm" onClick={() => setMode('selection')} className="h-8 w-8 p-0">
                  <ArrowLeft size={16} />
                </Button>
                <h3 className="font-semibold">Selecciona el documento fuente</h3>
             </div>
             
             <div className="space-y-2">
                <label className="text-sm font-medium">Documento a responder</label>
                <div className="relative">
                    <select 
                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 appearance-none cursor-pointer"
                    onChange={handleReactiveSelect}
                    defaultValue=""
                    >
                    <option value="" disabled>Seleccionar documento...</option>
                    <option value="acusacion">Acusación Ministerio Público (Folio: 2392)</option>
                    <option value="notificacion">Notificación de Medidas Cautelares</option>
                    </select>
                </div>
                <p className="text-xs text-muted-foreground">
                    Al seleccionar un documento, la IA analizará automáticamente las discrepancias y propondrá estrategias de defensa.
                </p>
             </div>
          </div>
        );

      case 'active':
        return (
          <div className="space-y-4 py-4 flex flex-col h-[400px]">
             <div className="flex items-center gap-2 border-b pb-2">
                <Button variant="ghost" size="sm" onClick={() => setMode('selection')} className="h-8 w-8 p-0">
                  <ArrowLeft size={16} />
                </Button>
                <h3 className="font-semibold">Asistente Jurídico</h3>
             </div>

             <div className="flex-1 bg-muted/30 rounded-lg p-4 overflow-y-auto space-y-3 text-sm">
                <div className="bg-muted p-3 rounded-lg rounded-tl-none max-w-[85%]">
                  Hola. Puedo ayudarte a encontrar inconsistencias o argumentos legales en el expediente. Prueba escribiendo &quot;Encontrar argumentos&quot;.
                </div>
                {conversation.map((msg, idx) => (
                    <div key={idx} className={`p-3 rounded-lg max-w-[85%] ${msg.role === 'user' ? 'bg-primary/10 text-primary rounded-tr-none ml-auto' : 'bg-muted rounded-tl-none'}`}>
                        {msg.text}
                    </div>
                ))}
                
                {isThinking && (
                  <div className="flex items-center gap-2 text-muted-foreground text-xs p-2">
                    <Loader2 size={14} className="animate-spin" /> Analizando expediente y buscando precedentes...
                  </div>
                )}
             </div>

             <form onSubmit={handleChatSubmit} className="flex gap-2">
               <input 
                 className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                 placeholder="Escribe 'Encontrar argumentos'..."
                 value={chatInput}
                 onChange={(e) => setChatInput(e.target.value)}
                 disabled={isThinking}
               />
               <Button type="submit" size="sm" disabled={!chatInput.trim() || isThinking}>
                 <Send size={16} />
               </Button>
             </form>
          </div>
        );

      case 'strategy-selection':
        return (
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-2 border-b pb-2">
                <Button variant="ghost" size="sm" onClick={() => setMode('selection')} className="h-8 w-8 p-0">
                  <ArrowLeft size={16} />
                </Button>
                <h3 className="font-semibold">Estrategias Sugeridas</h3>
             </div>
             
             <p className="text-sm text-muted-foreground">
               Se han detectado las siguientes líneas de argumentación basadas en {mode === 'reactive' ? 'el documento seleccionado' : 'el análisis del expediente'}.
             </p>

             <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {mockStrategies.map(strategy => {
                  const isSelected = selectedStrategies.includes(strategy.id);
                  return (
                    <div 
                        key={strategy.id} 
                        className={`border rounded-lg p-3 space-y-2 cursor-pointer transition-all duration-200 ${isSelected ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'hover:bg-muted/30 hover:border-primary/50'}`} 
                        onClick={() => toggleStrategy(strategy.id)}
                    >
                        <div className="flex items-start gap-3">
                        <div className={`mt-1 h-5 w-5 rounded border flex items-center justify-center transition-colors shrink-0 ${isSelected ? 'bg-primary border-primary text-primary-foreground' : 'border-muted-foreground bg-transparent'}`}>
                            {isSelected && <CheckSquare size={14} />}
                        </div>
                        <div className="flex-1 space-y-1">
                            <p className="font-semibold text-sm">{strategy.title}</p>
                            <p className="text-xs text-foreground/90">{strategy.description}</p>
                            
                            {strategy.mismatch_paragraph && (
                            <div className="bg-amber-500/10 border border-amber-500/20 p-2 rounded text-[11px] text-amber-800 dark:text-amber-500 mt-2">
                                <span className="font-bold">Contradicción detectada:</span> &quot;{strategy.mismatch_paragraph}&quot;
                            </div>
                            )}
                            
                            <div className="text-[10px] text-muted-foreground mt-1 font-medium bg-muted inline-block px-2 py-0.5 rounded">
                            Fundamento: {strategy.legal_basis}
                            </div>
                        </div>
                        </div>
                    </div>
                  );
                })}
             </div>

             <div className="pt-4 flex justify-end gap-2 border-t mt-2">
                <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
                <Button disabled={selectedStrategies.length === 0} onClick={() => setOpen(false)}>
                  Generar Documento ({selectedStrategies.length})
                </Button>
             </div>
          </div>
        );
    }
  };

  return (
    <ResponsiveModal
      title="Crear Documento"
      description="Genera escritos jurídicos basados en análisis de documentos o búsqueda de argumentos."
      trigger={
        <Button variant="outline" className="flex items-center gap-2">
          <FilePlus size={16} /> Crear Documento
        </Button>
      }
      open={open}
      onOpenChange={handleOpenChange}
    >
      {renderContent()}
    </ResponsiveModal>
  );
}
