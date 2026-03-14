"use client"
import React, { useState } from "react";
import { 
  Network, FileSignature, CheckCircle2, ArrowRight, 
  Plus, Settings2, Trash2, Edit3, GitBranch, MoreVertical
} from "lucide-react";
import { Layout } from "@/components/navigation_wrapper";

export default function TaxonomyPage() {
  const [activeTab, setActiveTab] = useState<"tipos" | "relaciones">("relaciones");
  const [flowDirection, setFlowDirection] = useState<"motion_to_agreement" | "agreement_to_motion">("motion_to_agreement");

  return (
    <Layout current="taxonomy">
    <div className="flex flex-col h-full p-6 bg-background text-foreground max-w-6xl mx-auto gap-6">
      
      {/* HEADER */}
      <div className="flex justify-between items-end border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Network size={28} className="text-primary"/> 
            Taxonomía y Flujos Procesales
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Define los tipos de documentos y cómo se relacionan para que la IA los clasifique automáticamente.
          </p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md shadow flex items-center gap-2 text-sm font-medium hover:bg-primary/90 transition-colors">
          <Plus size={18} />
          Nuevo Flujo
        </button>
      </div>

      {/* SHADCN TABS */}
      <div className="flex space-x-4 border-b">
        <button 
          onClick={() => setActiveTab("tipos")}
          className={`px-4 py-2 font-medium flex gap-2 items-center border-b-2 transition-colors ${
            activeTab === "tipos" ? "border-primary text-foreground" : "border-transparent text-muted-foreground"
          }`}
        >
          <Settings2 size={18}/> Catálogo de Tipos
        </button>
        <button 
          onClick={() => setActiveTab("relaciones")}
          className={`px-4 py-2 font-medium flex gap-2 items-center border-b-2 transition-colors ${
            activeTab === "relaciones" ? "border-primary text-foreground" : "border-transparent text-muted-foreground"
          }`}
        >
          <GitBranch size={18}/> Reglas de Relación (Flujos)
        </button>
      </div>

      {/* CONTENIDO DE TABS */}
      <div className="mt-2">

        {/* --- TAB 1: CATÁLOGO DE TIPOS (Catálogos simples) --- */}
        {activeTab === "tipos" && (
          <div className="grid md:grid-cols-2 gap-8">
            {/* Lista de Motions (Promociones) */}
            <div className="border rounded-xl p-5 bg-card shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold flex items-center gap-2 text-blue-600 dark:text-blue-400">
                  <FileSignature size={18}/> Promociones (Despacho)
                </h3>
                <button className="text-xs bg-muted px-2 py-1 rounded hover:bg-muted/80">+ Agregar</button>
              </div>
              <ul className="space-y-2">
                <li className="flex justify-between items-center p-2 hover:bg-muted/50 rounded-lg group">
                  <span className="text-sm font-medium">Ofrecimiento de Pruebas</span>
                  <div className="hidden group-hover:flex gap-2 text-muted-foreground">
                    <Edit3 size={14} className="cursor-pointer hover:text-foreground"/>
                    <Trash2 size={14} className="cursor-pointer hover:text-red-500"/>
                  </div>
                </li>
                <li className="flex justify-between items-center p-2 hover:bg-muted/50 rounded-lg group">
                  <span className="text-sm font-medium">Solicitud de Audiencia Inicial</span>
                  <div className="hidden group-hover:flex gap-2 text-muted-foreground">
                    <Edit3 size={14} className="cursor-pointer hover:text-foreground"/>
                    <Trash2 size={14} className="cursor-pointer hover:text-red-500"/>
                  </div>
                </li>
              </ul>
            </div>

            {/* Lista de Agreements (Acuerdos) */}
            <div className="border rounded-xl p-5 bg-card shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold flex items-center gap-2 text-green-600 dark:text-green-400">
                  <CheckCircle2 size={18}/> Acuerdos (Autoridad)
                </h3>
                <button className="text-xs bg-muted px-2 py-1 rounded hover:bg-muted/80">+ Agregar</button>
              </div>
              <ul className="space-y-2">
                <li className="flex justify-between items-center p-2 hover:bg-muted/50 rounded-lg group">
                  <span className="text-sm font-medium">Auto de Radicación</span>
                  <div className="hidden group-hover:flex gap-2 text-muted-foreground">
                    <Edit3 size={14} className="cursor-pointer hover:text-foreground"/>
                    <Trash2 size={14} className="cursor-pointer hover:text-red-500"/>
                  </div>
                </li>
                <li className="flex justify-between items-center p-2 hover:bg-muted/50 rounded-lg group">
                  <span className="text-sm font-medium">Acuerdo Admisorio de Pruebas</span>
                  <div className="hidden group-hover:flex gap-2 text-muted-foreground">
                    <Edit3 size={14} className="cursor-pointer hover:text-foreground"/>
                    <Trash2 size={14} className="cursor-pointer hover:text-red-500"/>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* --- TAB 2: REGLAS DE RELACIÓN (Motor Zapier-style) --- */}
        {activeTab === "relaciones" && (
          <div className="space-y-6">
            
            {/* Controles de Vista */}
            <div className="flex justify-center mb-8">
              <div className="bg-muted p-1 rounded-lg inline-flex">
                <button 
                  onClick={() => setFlowDirection("motion_to_agreement")}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${flowDirection === "motion_to_agreement" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  Promoción ➔ Acuerdo
                </button>
                <button 
                  onClick={() => setFlowDirection("agreement_to_motion")}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${flowDirection === "agreement_to_motion" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  Acuerdo ➔ Promoción
                </button>
              </div>
            </div>

            {/* Listado de Flujos Visuales */}
            <div className="space-y-6">
              
              {/* Flujo Ejemplo 1: Motion -> Agreement */}
              {flowDirection === "motion_to_agreement" && (
                <div className="bg-card border rounded-xl p-6 shadow-sm relative">
                  <div className="absolute top-4 right-4 text-muted-foreground hover:text-foreground cursor-pointer">
                    <MoreVertical size={20} />
                  </div>
                  
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    {/* ORIGEN (Motion) */}
                    <div className="flex-1 w-full border-2 border-blue-200 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-950/20 rounded-lg p-4">
                      <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 block">Cuando enviamos...</span>
                      <div className="flex items-center gap-3">
                        <FileSignature size={24} className="text-blue-500"/>
                        <span className="font-semibold text-lg">Ofrecimiento de Pruebas</span>
                      </div>
                    </div>

                    {/* FLECHA */}
                    <div className="flex flex-col items-center justify-center text-muted-foreground">
                      <ArrowRight size={32} strokeWidth={1.5} className="rotate-90 md:rotate-0 my-2 md:my-0"/>
                      <span className="text-[10px] uppercase font-bold mt-1">Espera Respuesta</span>
                    </div>

                    {/* DESTINO (Agreements Múltiples) */}
                    <div className="flex-1 w-full border-2 border-green-200 dark:border-green-900/50 bg-green-50/50 dark:bg-green-950/20 rounded-lg p-4">
                      <span className="text-[10px] font-bold text-green-600 dark:text-green-400 uppercase tracking-wider mb-2 block">Posibles respuestas de la autoridad...</span>
                      <div className="space-y-2">
                        <div className="bg-background border rounded p-2 flex items-center gap-2 shadow-sm">
                          <CheckCircle2 size={16} className="text-green-500"/>
                          <span className="text-sm font-medium">Acuerdo Admisorio de Pruebas</span>
                        </div>
                        <div className="bg-background border rounded p-2 flex items-center gap-2 shadow-sm">
                          <CheckCircle2 size={16} className="text-orange-500"/>
                          <span className="text-sm font-medium">Acuerdo Desechatorio (Parcial o Total)</span>
                        </div>
                        <button className="w-full border border-dashed border-green-300 dark:border-green-800 rounded p-2 text-xs text-green-700 dark:text-green-400 font-medium hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors">
                          + Añadir otra posible respuesta
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Flujo Ejemplo 2: Agreement -> Motion */}
              {flowDirection === "agreement_to_motion" && (
                <div className="bg-card border rounded-xl p-6 shadow-sm relative">
                  <div className="absolute top-4 right-4 text-muted-foreground hover:text-foreground cursor-pointer">
                    <MoreVertical size={20} />
                  </div>
                  
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    {/* ORIGEN (Agreement) */}
                    <div className="flex-1 w-full border-2 border-green-200 dark:border-green-900/50 bg-green-50/50 dark:bg-green-950/20 rounded-lg p-4">
                      <span className="text-[10px] font-bold text-green-600 dark:text-green-400 uppercase tracking-wider mb-2 block">Cuando recibimos...</span>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 size={24} className="text-green-500"/>
                        <span className="font-semibold text-lg">Prevención (Falta de Claridad)</span>
                      </div>
                    </div>

                    {/* FLECHA */}
                    <div className="flex flex-col items-center justify-center text-muted-foreground">
                      <ArrowRight size={32} strokeWidth={1.5} className="rotate-90 md:rotate-0 my-2 md:my-0"/>
                      <span className="text-[10px] uppercase font-bold mt-1">Habilita enviar</span>
                    </div>

                    {/* DESTINO (Motions Múltiples) */}
                    <div className="flex-1 w-full border-2 border-blue-200 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-950/20 rounded-lg p-4">
                      <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2 block">Debemos presentar...</span>
                      <div className="space-y-2">
                        <div className="bg-background border rounded p-2 flex items-center gap-2 shadow-sm">
                          <FileSignature size={16} className="text-blue-500"/>
                          <span className="text-sm font-medium">Escrito de Desahogo de Prevención</span>
                        </div>
                        <button className="w-full border border-dashed border-blue-300 dark:border-blue-800 rounded p-2 text-xs text-blue-700 dark:text-blue-400 font-medium hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors">
                          + Añadir otra promoción
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
</Layout>
  );
}
