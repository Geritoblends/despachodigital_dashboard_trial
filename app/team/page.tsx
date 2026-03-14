"use client"
import React, { useState } from "react";
import { 
  Users, UserPlus, Shield, Briefcase, 
  MoreVertical, Check, X, Search, SlidersHorizontal 
} from "lucide-react";
import { Layout } from "@/components/navigation_wrapper";

export default function TeamPage() {
  const [activeTab, setActiveTab] = useState<"directorio" | "permisos">("directorio");

  return (
    <Layout current="team">
    <div className="flex flex-col h-full p-6 bg-background text-foreground max-w-6xl mx-auto gap-6">
      
      {/* HEADER */}
      <div className="flex justify-between items-end border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Users size={28} className="text-primary"/> 
            Equipo del Despacho
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Gestiona abogados, pasantes y sus niveles de acceso.
          </p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md shadow flex items-center gap-2 text-sm font-medium hover:bg-primary/90 transition-colors">
          <UserPlus size={18} />
          Invitar Miembro
        </button>
      </div>

      {/* SHADCN TABS */}
      <div className="flex space-x-4 border-b">
        <button 
          onClick={() => setActiveTab("directorio")}
          className={`px-4 py-2 font-medium flex gap-2 items-center border-b-2 transition-colors ${
            activeTab === "directorio" ? "border-primary text-foreground" : "border-transparent text-muted-foreground"
          }`}
        >
          <Users size={18}/> Directorio y Carga
        </button>
        <button 
          onClick={() => setActiveTab("permisos")}
          className={`px-4 py-2 font-medium flex gap-2 items-center border-b-2 transition-colors ${
            activeTab === "permisos" ? "border-primary text-foreground" : "border-transparent text-muted-foreground"
          }`}
        >
          <Shield size={18}/> Matriz de Permisos
        </button>
      </div>

      {/* CONTENIDO DE TABS */}
      <div className="mt-2">

        {/* --- TAB 1: DIRECTORIO Y CARGA DE TRABAJO --- */}
        {activeTab === "directorio" && (
          <div className="space-y-4">
            {/* Buscador y Filtros */}
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input 
                  type="text" 
                  placeholder="Buscar por nombre o correo..." 
                  className="w-full pl-9 pr-4 py-2 rounded-md border bg-background text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <button className="border px-3 py-2 rounded-md flex items-center gap-2 text-sm text-muted-foreground hover:bg-muted">
                <SlidersHorizontal size={16}/> Filtrar Rol
              </button>
            </div>

            {/* Data Table de Usuarios */}
            <div className="border rounded-xl overflow-hidden bg-card shadow-sm">
              <table className="w-full text-sm text-left">
                <thead className="bg-muted/50 text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Nombre</th>
                    <th className="px-4 py-3 font-medium">Rol</th>
                    <th className="px-4 py-3 font-medium">Casos Activos</th>
                    <th className="px-4 py-3 font-medium">Tareas Pendientes</th>
                    <th className="px-4 py-3 font-medium text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {/* Usuario 1: Jefe */}
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs">RM</div>
                        <div>
                          <p className="font-semibold">Roberto Martínez</p>
                          <p className="text-xs text-muted-foreground">roberto@becerril.mx</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400 px-2 py-1 rounded-full text-xs font-medium border border-purple-200 dark:border-purple-800">Socio Director</span>
                    </td>
                    <td className="px-4 py-3"><div className="flex items-center gap-1.5"><Briefcase size={14} className="text-muted-foreground"/> 12 Casos</div></td>
                    <td className="px-4 py-3"><span className="text-green-600 dark:text-green-400 font-medium">0 urgentes</span></td>
                    <td className="px-4 py-3 text-right"><button className="p-1 hover:bg-muted rounded text-muted-foreground"><MoreVertical size={16}/></button></td>
                  </tr>

                  {/* Usuario 2: Asociado (Sobrecargado) */}
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">LM</div>
                        <div>
                          <p className="font-semibold">Luis Mendoza</p>
                          <p className="text-xs text-muted-foreground">luis@becerril.mx</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400 px-2 py-1 rounded-full text-xs font-medium border border-blue-200 dark:border-blue-800">Abogado Asociado</span>
                    </td>
                    <td className="px-4 py-3"><div className="flex items-center gap-1.5"><Briefcase size={14} className="text-muted-foreground"/> 8 Casos</div></td>
                    <td className="px-4 py-3"><span className="text-red-600 dark:text-red-400 font-medium">5 urgentes</span></td>
                    <td className="px-4 py-3 text-right"><button className="p-1 hover:bg-muted rounded text-muted-foreground"><MoreVertical size={16}/></button></td>
                  </tr>

                  {/* Usuario 3: Pasante */}
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-teal-500 text-white flex items-center justify-center font-bold text-xs">AG</div>
                        <div>
                          <p className="font-semibold">Ana Gómez</p>
                          <p className="text-xs text-muted-foreground">ana@becerril.mx</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 px-2 py-1 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700">Pasante</span>
                    </td>
                    <td className="px-4 py-3"><div className="flex items-center gap-1.5"><Briefcase size={14} className="text-muted-foreground"/> 2 Casos</div></td>
                    <td className="px-4 py-3"><span className="text-muted-foreground">2 normales</span></td>
                    <td className="px-4 py-3 text-right"><button className="p-1 hover:bg-muted rounded text-muted-foreground"><MoreVertical size={16}/></button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- TAB 2: MATRIZ DE PERMISOS --- */}
        {activeTab === "permisos" && (
          <div className="space-y-6">
            <div className="bg-muted/40 p-4 rounded-xl border">
              <p className="text-sm text-muted-foreground">
                Controla qué acciones pueden realizar los diferentes roles dentro de la plataforma. Los cambios se guardan automáticamente.
              </p>
            </div>

            <div className="border rounded-xl overflow-hidden bg-card shadow-sm overflow-x-auto">
              <table className="w-full text-sm text-center">
                <thead className="bg-muted/50 text-muted-foreground">
                  <tr>
                    <th className="px-4 py-4 font-medium text-left">Nivel de Acceso</th>
                    <th className="px-4 py-4 font-medium border-l">Crear Casos</th>
                    <th className="px-4 py-4 font-medium border-l">Confirmar IA (Docs)</th>
                    <th className="px-4 py-4 font-medium border-l">Hablar con Clientes</th>
                    <th className="px-4 py-4 font-medium border-l">Ver Finanzas</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {/* Fila 1 */}
                  <tr className="hover:bg-muted/10">
                    <td className="px-4 py-4 font-semibold text-left text-purple-600 dark:text-purple-400">Socio Director</td>
                    <td className="px-4 py-4 border-l"><Check size={18} className="mx-auto text-green-500"/></td>
                    <td className="px-4 py-4 border-l"><Check size={18} className="mx-auto text-green-500"/></td>
                    <td className="px-4 py-4 border-l"><Check size={18} className="mx-auto text-green-500"/></td>
                    <td className="px-4 py-4 border-l"><Check size={18} className="mx-auto text-green-500"/></td>
                  </tr>
                  {/* Fila 2 */}
                  <tr className="hover:bg-muted/10">
                    <td className="px-4 py-4 font-semibold text-left text-blue-600 dark:text-blue-400">Abogado Asociado</td>
                    <td className="px-4 py-4 border-l"><Check size={18} className="mx-auto text-green-500"/></td>
                    <td className="px-4 py-4 border-l"><Check size={18} className="mx-auto text-green-500"/></td>
                    <td className="px-4 py-4 border-l"><Check size={18} className="mx-auto text-green-500"/></td>
                    <td className="px-4 py-4 border-l"><X size={18} className="mx-auto text-muted-foreground/30"/></td>
                  </tr>
                  {/* Fila 3 */}
                  <tr className="hover:bg-muted/10">
                    <td className="px-4 py-4 font-semibold text-left text-slate-600 dark:text-slate-400">Pasante</td>
                    <td className="px-4 py-4 border-l"><X size={18} className="mx-auto text-muted-foreground/30"/></td>
                    <td className="px-4 py-4 border-l">
                      {/* Simulación de un Shadcn Switch */}
                      <div className="w-9 h-5 bg-muted-foreground/30 rounded-full mx-auto relative cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full absolute left-0.5 top-0.5 shadow-sm"></div>
                      </div>
                    </td>
                    <td className="px-4 py-4 border-l">
                      <div className="w-9 h-5 bg-muted-foreground/30 rounded-full mx-auto relative cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full absolute left-0.5 top-0.5 shadow-sm"></div>
                      </div>
                    </td>
                    <td className="px-4 py-4 border-l"><X size={18} className="mx-auto text-muted-foreground/30"/></td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        )}

      </div>
    </div>
</Layout>
  );
}
