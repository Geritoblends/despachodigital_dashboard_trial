"use client";
import React, { useState } from "react";
import {
  FileText,
  UploadCloud,
  FileSignature,
  Gavel,
  CalendarDays,
  CheckCircle2,
  Clock,
  ChevronRight,
  AlertCircle,
  Video,
  Users,
  Box,
  Check,
  X,
  Pencil,
  Save
} from "lucide-react";
import { Layout } from "@/components/navigation_wrapper";
import { ResponsiveModal } from "@/components/responsive-modal";
import { NewCaseModal } from "@/components/cases/new-case-modal";
import { CreateDocumentModal } from "@/components/cases/create-document-modal";

// 1. Tipos basados en tu esquema SQL para TypeScript
type EvidenceType = 'physical' | 'digital' | 'testimonial' | 'expert';
type EvidenceStatus = 'collected' | 'offered' | 'admitted' | 'excluded' | 'withdrawn';
type Party = 'prosecution' | 'defense';

interface SuggestedEvidence {
  id: string;
  evidence_type: EvidenceType;
  status: EvidenceStatus;
  party: Party;
  occured_at: string;
  description: string;
}

// 2. Mock de datos simulando la respuesta del LLM
const mockSugerenciasIA: SuggestedEvidence[] = [
  {
    id: "uuid-1",
    evidence_type: "digital",
    status: "collected",
    party: "prosecution",
    occured_at: "2026-03-08T14:30:00Z",
    description: "Grabación de cámara de seguridad (C5) ubicada en la intersección, mostrando el momento exacto del incidente a las 14:30 hrs.",
  },
  {
    id: "uuid-2",
    evidence_type: "testimonial",
    status: "collected",
    party: "prosecution",
    occured_at: "2026-03-08T15:00:00Z",
    description: "Entrevista de primer respondiente al testigo presencial ocular, C. Juan Pérez, quien confirma el exceso de velocidad.",
  }
];

// Helpers para UI (Iconos y traducciones visuales)
const getEvidenceIcon = (type: EvidenceType) => {
  switch (type) {
    case 'digital': return <Video size={16} />;
    case 'testimonial': return <Users size={16} />;
    case 'physical': return <Box size={16} />;
    case 'expert': return <FileSignature size={16} />;
  }
};

const translateType = (type: EvidenceType) => {
  const types = { physical: 'Física', digital: 'Digital', testimonial: 'Testimonial', expert: 'Pericial' };
  return types[type];
};

export default function CasePage() {
  const [activeTab, setActiveTab] = useState<"documentos" | "timeline">(
    "documentos",
  );
  // Simulación: Si hay documentos que la IA leyó pero el abogado no ha confirmado
  const [pendingDocsReview] = useState(true);

  // --- STATE PARA EDICIÓN ---
  const [suggestions, setSuggestions] = useState<SuggestedEvidence[]>(mockSugerenciasIA);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<SuggestedEvidence>>({});

  const handleEditClick = (evidence: SuggestedEvidence) => {
    setEditingId(evidence.id);
    setEditForm({ ...evidence });
  };

  const handleSaveClick = () => {
    if (editingId && editForm) {
      setSuggestions((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, ...editForm } as SuggestedEvidence : item
        )
      );
      setEditingId(null);
      setEditForm({});
    }
  };

  const handleCancelClick = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleInputChange = (field: keyof SuggestedEvidence, value: string) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Layout current="cases">
      <div className="flex flex-col h-full p-6 bg-background text-foreground max-w-5xl mx-auto gap-6">
        {/* HEADER DEL CASO Y GLOBAL SWITCHER */}
        <div className="flex justify-between items-end border-b pb-4">
          <div>
            <p className="text-sm text-muted-foreground font-medium mb-1">
              Expediente Activo
            </p>
            <select className="bg-transparent text-2xl font-bold outline-none cursor-pointer">
              <option>Becerril vs. Estado (Homicidio Culposo)</option>
              <option>López (Amparo Directo)</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
             <NewCaseModal />
             <CreateDocumentModal />
          </div>
        </div>

        {/* SHADCN TABS (Navegación) */}
        <div className="flex space-x-4 border-b">
          <button
            onClick={() => setActiveTab("documentos")}
            className={`px-4 py-2 font-medium flex gap-2 items-center border-b-2 transition-colors ${
              activeTab === "documentos"
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground"
            }`}
          >
            <FileText size={18} /> Documentos
          </button>
          <button
            onClick={() => setActiveTab("timeline")}
            className={`px-4 py-2 font-medium flex gap-2 items-center border-b-2 transition-colors ${
              activeTab === "timeline"
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground"
            }`}
          >
            <CalendarDays size={18} /> Línea de Tiempo
          </button>
        </div>

        {/* CONTENIDO DE LAS TABS */}
        <div className="mt-2">
          {/* --- TAB 1: DOCUMENTOS --- */}
          {activeTab === "documentos" && (
            <div className="space-y-6">
              {/* Dropzone para subir PDFs Raw */}
              <div className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 cursor-pointer transition-colors">
                <UploadCloud size={32} className="mb-2" />
                <p className="font-medium">Arrastra tus archivos PDF aquí</p>
                <p className="text-sm">o haz clic para explorar</p>
              </div>

              {/* Sección Condicional: Documentos por procesar */}
              {pendingDocsReview && (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-5">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-amber-700 dark:text-amber-500 flex items-center gap-2">
                      <AlertCircle size={18} />
                      Documentos por clasificar (2)
                    </h3>
                    
                    {/* AQUÍ INYECTAMOS EL MODAL RESPONSIVO */}
                    <ResponsiveModal
                      title="Sugerencias de Evidencia (IA)"
                      description="La IA ha detectado posibles elementos de evidencia en el documento 'Informe_Policial_Homologado.pdf'. Revisa y clasifica."
                      trigger={
                        <button className="text-sm font-medium text-amber-700 dark:text-amber-500 hover:underline">
                          Revisar todos
                        </button>
                      }
                    >
                      {/* Contenido del Modal: Lista de Evidencias Sugeridas */}
                      <div className="flex flex-col gap-4 mt-4 max-h-[60vh] overflow-y-auto pr-2">
                        {suggestions.map((evidencia) => (
                          <div key={evidencia.id} className="border rounded-lg p-4 bg-card shadow-sm space-y-3">
                            {editingId === evidencia.id ? (
                                // --- MODO EDICIÓN ---
                                <div className="space-y-3 animate-in fade-in duration-200">
                                   <div className="flex justify-between items-center">
                                      <span className="text-xs font-bold text-primary uppercase tracking-wider">
                                        Editando Sugerencia
                                      </span>
                                   </div>
                                   
                                   <div>
                                      <label className="text-xs font-semibold text-muted-foreground">Descripción</label>
                                      <textarea
                                        className="w-full mt-1 p-2 text-sm border rounded-md bg-background focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                                        rows={3}
                                        value={editForm.description || ""}
                                        onChange={(e) => handleInputChange("description", e.target.value)}
                                      />
                                   </div>

                                   <div className="flex justify-end gap-2 pt-2">
                                        <button 
                                            onClick={handleCancelClick} 
                                            className="px-3 py-1.5 text-xs font-medium border rounded hover:bg-muted transition-colors"
                                        >
                                           Cancelar
                                        </button>
                                        <button 
                                            onClick={handleSaveClick} 
                                            className="px-3 py-1.5 text-xs font-medium bg-primary text-primary-foreground rounded hover:bg-primary/90 flex items-center gap-1 transition-colors"
                                        >
                                           <Save size={14} /> Guardar
                                        </button>
                                   </div>
                                </div>
                            ) : (
                                // --- MODO VISUALIZACIÓN ---
                                <>
                                    <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-2">
                                        <span className="bg-primary/10 text-primary p-1.5 rounded-md">
                                        {getEvidenceIcon(evidencia.evidence_type)}
                                        </span>
                                        <div>
                                        <p className="text-sm font-semibold leading-none">
                                            Prueba {translateType(evidencia.evidence_type)}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {new Date(evidencia.occured_at).toLocaleDateString('es-MX', { 
                                            year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                                            })}
                                        </p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-muted rounded-full">
                                        {evidencia.party === 'prosecution' ? 'Fiscalía/Asesor' : 'Defensa'}
                                    </span>
                                    </div>
                                    
                                    <p className="text-sm text-foreground">
                                    {evidencia.description}
                                    </p>

                                    <div className="flex justify-between items-center pt-2 border-t">
                                    <span className="text-xs text-muted-foreground font-medium">
                                        Estado: <span className="text-foreground capitalize">{evidencia.status}</span>
                                    </span>
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => handleEditClick(evidencia)}
                                            className="p-1.5 text-blue-500 hover:bg-blue-500/10 rounded-md transition-colors" 
                                            title="Editar"
                                        >
                                          <Pencil size={16} />
                                        </button>
                                        <button className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-md transition-colors" title="Descartar">
                                          <X size={16} />
                                        </button>
                                        <button className="p-1.5 text-green-500 hover:bg-green-500/10 rounded-md transition-colors" title="Confirmar y Añadir">
                                          <Check size={16} />
                                        </button>
                                    </div>
                                    </div>
                                </>
                            )}
                          </div>
                        ))}
                      </div>
                    </ResponsiveModal>
                  </div>

                  <div className="bg-background rounded-lg p-3 border shadow-sm flex justify-between items-center">
                    <div>
                      <p className="font-medium text-sm">
                        Informe_Policial_Homologado.pdf
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Sugerencia: Contiene 2 Evidencias. Requiere revisión.
                      </p>
                    </div>
                    <button className="px-3 py-1.5 bg-secondary text-secondary-foreground rounded-md text-xs font-medium">
                      Confirmar
                    </button>
                  </div>
                </div>
              )}

              {/* Data Table de Documentos Procesados */}
              <div>
                <h3 className="font-semibold mb-3">Expediente Digital</h3>
                <div className="border rounded-xl overflow-hidden">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted text-muted-foreground">
                      <tr>
                        <th className="px-4 py-3 font-medium">
                          Nombre del Archivo
                        </th>
                        <th className="px-4 py-3 font-medium">
                          Fecha de Subida
                        </th>
                        <th className="px-4 py-3 font-medium">Contenido</th>
                        <th className="px-4 py-3 font-medium text-right">
                          Acción
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr className="hover:bg-muted/50">
                        <td className="px-4 py-3 font-medium flex items-center gap-2">
                          <FileText size={16} className="text-blue-500" />{" "}
                          Solicitud_Copias_Firmado.pdf
                        </td>
                        <td className="px-4 py-3">05 Mar 2026</td>
                        <td className="px-4 py-3">
                          <span className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 px-2 py-1 rounded-full text-xs">
                            1 Promoción
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <ChevronRight
                            size={18}
                            className="inline text-muted-foreground cursor-pointer"
                          />
                        </td>
                      </tr>
                      <tr className="hover:bg-muted/50">
                        <td className="px-4 py-3 font-medium flex items-center gap-2">
                          <FileText size={16} className="text-green-500" />{" "}
                          Acuerdo_Aceptacion.pdf
                        </td>
                        <td className="px-4 py-3">07 Mar 2026</td>
                        <td className="px-4 py-3">
                          <span className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 px-2 py-1 rounded-full text-xs">
                            1 Acuerdo
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <ChevronRight
                            size={18}
                            className="inline text-muted-foreground cursor-pointer"
                          />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* --- TAB 2: TIMELINE VERTICAL --- */}
          {activeTab === "timeline" && (
            <div className="relative pl-6 border-l-2 border-muted space-y-8 py-4 ml-4">
              {/* Evento: Etapa */}
              <div className="relative">
                <div className="absolute -left-[35px] bg-background border-2 border-primary rounded-full p-1.5">
                  <Gavel size={16} className="text-primary" />
                </div>
                <h3 className="font-bold text-lg">Investigación Inicial</h3>
                <p className="text-sm text-muted-foreground">
                  Inició: 01 Marzo 2026
                </p>
              </div>

              {/* Documento: Promoción (Despacho) */}
              <div className="relative">
                <div className="absolute -left-[31px] bg-blue-100 dark:bg-blue-900 rounded-full p-1.5">
                  <FileSignature
                    size={14}
                    className="text-blue-600 dark:text-blue-400"
                  />
                </div>
                <div className="border rounded-xl p-4 shadow-sm bg-card hover:border-blue-400 transition-colors cursor-pointer">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                        Promoción Enviada
                      </span>
                      <p className="font-medium mt-1">
                        Designación de Asesores Jurídicos
                      </p>
                      <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                        Resumen: Se nombra al equipo legal del despacho Becerril
                        para la representación de la víctima en la carpeta de
                        investigación.
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      03 Mar
                    </span>
                  </div>
                </div>
              </div>

              {/* Documento: Acuerdo (Autoridad) */}
              <div className="relative">
                <div className="absolute -left-[31px] bg-green-100 dark:bg-green-900 rounded-full p-1.5">
                  <CheckCircle2
                    size={14}
                    className="text-green-600 dark:text-green-400"
                  />
                </div>
                <div className="border rounded-xl p-4 shadow-sm bg-card hover:border-green-400 transition-colors cursor-pointer">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-wider">
                        Acuerdo Recibido
                      </span>
                      <p className="font-medium mt-1">
                        Se reconoce personalidad jurídica
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Resumen: La autoridad acepta la designación de los
                        abogados y autoriza el acceso a la carpeta.
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      07 Mar
                    </span>
                  </div>
                </div>
              </div>

              {/* Tarea Pendiente (Futura Promoción de otro abogado) */}
              <div className="relative opacity-70">
                <div className="absolute -left-[31px] bg-muted border border-dashed border-muted-foreground rounded-full p-1.5">
                  <Clock size={14} className="text-muted-foreground" />
                </div>
                <div className="border border-dashed rounded-xl p-4 bg-background">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                        Tarea Pendiente (Futura Promoción)
                      </span>
                      <p className="font-medium mt-1">
                        Ofrecimiento de Datos de Prueba (Videos)
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Asignado a: Lic. Martínez • Vence en 2 días
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
