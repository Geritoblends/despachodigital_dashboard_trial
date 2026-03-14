"use client";
import React, { useState } from "react";
import {
  CalendarDays,
  List,
  CheckSquare,
  Clock,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  FileText,
  X,
  PlusCircle,
  User,
} from "lucide-react";
import { Layout } from "@/components/navigation_wrapper";

export default function AssignmentsPage() {
  const [view, setView] = useState<"calendar" | "list">("calendar");
  const [selectedTask, setSelectedTask] = useState<boolean>(false); // Simula abrir una tarea
  const [role, setRole] = useState<"lawyer" | "client">("lawyer");

  return (
    <Layout current="assignments">
    <div className="flex h-full bg-background text-foreground max-w-6xl mx-auto overflow-hidden relative">
      {/* CONTENEDOR PRINCIPAL */}
      <div
        className={`flex-1 p-6 transition-all duration-300 ${selectedTask ? "pr-[400px]" : ""}`}
      >
        {/* HEADER Y CONTROLES */}
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <CheckSquare size={24} className="text-primary" />
              Mis Tareas
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Tienes 3 tareas pendientes esta semana.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Toggle Abogado/Cliente (Solo para tu testing) */}
            <select
              className="border rounded p-1 text-sm bg-muted text-muted-foreground"
              value={role}
              onChange={(e) => setRole(e.target.value as "lawyer" | "client")}
            >
              <option value="lawyer">Vista: Abogado</option>
              <option value="client">Vista: Cliente</option>
            </select>

            {/* Toggle Canvas Calendar / Lista */}
            <div className="flex bg-muted p-1 rounded-lg">
              <button
                onClick={() => setView("list")}
                className={`p-1.5 rounded-md ${view === "list" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}
              >
                <List size={18} />
              </button>
              <button
                onClick={() => setView("calendar")}
                className={`p-1.5 rounded-md ${view === "calendar" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}
              >
                <CalendarDays size={18} />
              </button>
            </div>
            {role === "lawyer" && (
              <button className="bg-primary text-primary-foreground px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-2 shadow-sm">
                <PlusCircle size={16} /> Nueva
              </button>
            )}
          </div>
        </div>

        {/* COMPONENTE: CANVAS CALENDAR GRID (Simulación de tu código) */}
        {view === "calendar" && (
          <div className="mb-8 border rounded-xl p-4 bg-card shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <p className="font-semibold text-lg">Marzo 2026</p>
              <div className="flex gap-2">
                <button className="p-1 hover:bg-muted rounded">
                  <ChevronLeft size={20} />
                </button>
                <button className="p-1 hover:bg-muted rounded">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
            {/* Grid de días */}
            <div className="grid grid-cols-7 gap-2 text-center">
              {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((day) => (
                <div
                  key={day}
                  className="text-xs font-medium text-muted-foreground mb-2"
                >
                  {day}
                </div>
              ))}
              {/* Simulación de la semana actual con las bolitas de colores */}
              {[8, 9, 10, 11, 12, 13, 14].map((date, i) => (
                <div
                  key={i}
                  className={`flex flex-col items-center p-2 rounded-lg cursor-pointer ${date === 10 ? "bg-primary/10 text-primary font-bold" : "hover:bg-muted"}`}
                >
                  <span>{date}</span>
                  <div className="flex gap-1 mt-1">
                    {date === 10 && (
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    )}{" "}
                    {/* Tarea urgente */}
                    {(date === 10 || date === 12) && (
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    )}{" "}
                    {/* Documento */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LISTA DE TAREAS PENDIENTES */}
        <div className="space-y-3">
          <h3 className="font-semibold text-muted-foreground text-sm uppercase tracking-wider mb-2">
            Para Hoy
          </h3>

          {/* Tarea 1: Abogado redactando promoción */}
          {role === "lawyer" && (
            <div
              onClick={() => setSelectedTask(true)}
              className="group border rounded-xl p-4 shadow-sm bg-card hover:border-primary cursor-pointer transition-all flex items-start gap-4"
            >
              <div className="mt-1 w-5 h-5 rounded border-2 border-muted-foreground group-hover:border-primary transition-colors" />
              <div className="flex-1">
                <div className="flex justify-between">
                  <p className="font-semibold text-foreground">
                    Redactar Ofrecimiento de Pruebas
                  </p>
                  <span className="text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 px-2 py-1 rounded-full flex items-center gap-1">
                    <Clock size={12} /> Vence a las 18:00
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Caso: Becerril vs. Estado • Etapa: Investigación Intermedia
                </p>
              </div>
            </div>
          )}

          {/* Tarea 2: Cliente (o Abogado viendo tareas del cliente) */}
          <div className="group border rounded-xl p-4 shadow-sm bg-card hover:border-primary cursor-pointer transition-all flex items-start gap-4">
            <div className="mt-1 w-5 h-5 rounded border-2 border-muted-foreground group-hover:border-primary transition-colors" />
            <div className="flex-1">
              <div className="flex justify-between">
                <p className="font-semibold text-foreground">
                  Subir copia de Identificación Oficial
                </p>
                <span className="text-xs font-medium text-muted-foreground px-2 py-1 rounded-full flex items-center gap-1">
                  Mañana
                </span>
              </div>
              {role === "lawyer" && (
                <p className="text-sm text-blue-600 dark:text-blue-400 mt-1 flex items-center gap-1">
                  <User size={14} /> Asignado al cliente: Juan Becerril
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PANEL LATERAL DE DETALLE DE TAREA (Slide-over) - EXCLUSIVO PARA ABOGADO */}
      {selectedTask && role === "lawyer" && (
        <div className="absolute right-0 top-0 bottom-0 w-[400px] bg-card border-l shadow-2xl p-6 overflow-y-auto animate-in slide-in-from-right z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">
                Detalle de Tarea
              </span>
              <h2 className="text-xl font-bold leading-tight">
                Redactar Ofrecimiento de Pruebas
              </h2>
            </div>
            <button
              onClick={() => setSelectedTask(false)}
              className="p-1 hover:bg-muted rounded-md text-muted-foreground"
            >
              <X size={20} />
            </button>
          </div>

          <p className="text-sm text-muted-foreground mb-6">
            Caso: Becerril vs. Estado
            <br />
            Fecha límite: Hoy, 18:00 hrs.
          </p>

          {/* LA MAGIA DEL LEGAL TECH: Recomendaciones del Sistema */}
          <div className="mb-6 space-y-4">
            <h3 className="text-sm font-semibold flex items-center gap-2 border-b pb-2">
              <BookOpen size={16} className="text-blue-500" />
              Fundamentación Recomendada
            </h3>

            <div className="bg-muted/50 p-3 rounded-lg border text-sm">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold">CNPP - Artículo 337</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded text-primary"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Descubrimiento probatorio. Las partes deberán descubrir los
                medios de prueba que pretendan ofrecer en la audiencia de
                juicio.
              </p>
            </div>

            <div className="bg-muted/50 p-3 rounded-lg border text-sm">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold">
                  Constitución - Art. 20, Ap. B, Fr. IV
                </span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded text-primary"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Se le recibirán los testigos y demás pruebas que ofrezca,
                concediéndosele el tiempo que la ley estime necesario...
              </p>
            </div>

            <button className="text-xs text-primary font-medium hover:underline">
              + Agregar otro artículo
            </button>
          </div>

          <div className="mb-8 space-y-4">
            <h3 className="text-sm font-semibold flex items-center gap-2 border-b pb-2">
              <FileText size={16} className="text-green-500" />
              Machote Sugerido
            </h3>
            <div className="border rounded-lg p-3 flex justify-between items-center hover:bg-muted cursor-pointer transition-colors">
              <div>
                <p className="font-medium text-sm">
                  Machote_Pruebas_Intermedia_v2.docx
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Usado en 45 casos exitosos
                </p>
              </div>
              <button className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                Usar
              </button>
            </div>
          </div>

          {/* Acción Final */}
          <button className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg font-medium hover:bg-primary/90 transition-colors">
            Subir Documento Finalizado
          </button>
        </div>
      )}
    </div>
    </Layout>
  );
}
