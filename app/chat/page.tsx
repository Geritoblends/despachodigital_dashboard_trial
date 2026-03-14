"use client";
import React, { useState } from "react";
import {
  Send,
  Paperclip,
  Bot,
  Sparkles,
  Info,
  FileText,
  Shield,
  User,
  CheckCheck,
} from "lucide-react";
import { Layout } from "@/components/navigation_wrapper";

export default function ChatPage() {
  const [role, setRole] = useState<"lawyer" | "client">("lawyer");
  const [chatMode, setChatMode] = useState<"human" | "ai">("human");
  const [message, setMessage] = useState("");

  return (
    <Layout current="chat">
      <div className="flex flex-col h-[calc(100vh-80px)] bg-background text-foreground max-w-4xl mx-auto border-x shadow-sm relative">
        {/* HEADER DEL CHAT */}
        <div className="flex justify-between items-center p-4 border-b bg-card z-10">
          <div>
            <p className="text-xs text-muted-foreground font-medium mb-1">
              Chat del Expediente
            </p>
            <select className="bg-transparent text-lg font-bold outline-none cursor-pointer">
              <option>Becerril vs. Estado (Homicidio Culposo)</option>
            </select>
          </div>

          <div className="flex items-center gap-4">
            {/* Toggle para probar vistas */}
            <select
              className="border rounded p-1 text-sm bg-muted text-muted-foreground"
              value={role}
              onChange={(e) => setRole(e.target.value as "lawyer" | "client")}
            >
              <option value="lawyer">Ver como: Abogado</option>
              <option value="client">Ver como: Cliente</option>
            </select>

            <div className="flex -space-x-2">
              <div
                className="w-8 h-8 rounded-full bg-blue-500 border-2 border-background flex items-center justify-center text-white text-xs font-bold"
                title="Abogado"
              >
                <Shield size={14} />
              </div>
              <div
                className="w-8 h-8 rounded-full bg-emerald-500 border-2 border-background flex items-center justify-center text-white text-xs font-bold"
                title="Cliente"
              >
                <User size={14} />
              </div>
              <div
                className="w-8 h-8 rounded-full bg-indigo-500 border-2 border-background flex items-center justify-center text-white text-xs font-bold"
                title="Asistente IA"
              >
                <Bot size={14} />
              </div>
            </div>
          </div>
        </div>

        {/* ÁREA DE MENSAJES */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-muted/10">
          {/* MENSAJE DE SISTEMA (Log) */}
          <div className="flex justify-center">
            <div className="bg-muted px-3 py-1.5 rounded-full text-xs text-muted-foreground flex items-center gap-2 shadow-sm border">
              <Info size={14} />
              El sistema detectó y clasificó `Acuerdo_Juez_08_Marzo.pdf` a las
              09:15 AM
            </div>
          </div>

          {/* MENSAJE DE LA IA (Proactivo) */}
          <div className="flex items-start gap-3 w-5/6">
            <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center shrink-0">
              <Sparkles
                size={16}
                className="text-indigo-600 dark:text-indigo-400"
              />
            </div>
            <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 p-3 rounded-2xl rounded-tl-none shadow-sm text-sm">
              <p className="font-semibold text-indigo-700 dark:text-indigo-400 text-xs mb-1 flex items-center gap-1">
                Asistente del Caso
              </p>
              <p className="text-foreground">
                He analizado el último acuerdo. El juez{" "}
                <span className="font-semibold">concedió la prórroga</span> de
                15 días para la investigación complementaria.
              </p>
              <div className="mt-2 bg-background p-2 rounded border flex items-center gap-2 cursor-pointer hover:border-indigo-300 transition-colors">
                <FileText size={16} className="text-indigo-500" />
                <div>
                  <p className="text-xs font-medium">
                    Acuerdo_Juez_08_Marzo.pdf
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Página 2, Párrafo 3
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* MENSAJE DEL ABOGADO */}
          <div
            className={`flex items-start gap-3 w-5/6 ${role === "lawyer" ? "ml-auto flex-row-reverse" : ""}`}
          >
            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center shrink-0">
              <Shield size={16} className="text-blue-600 dark:text-blue-400" />
            </div>
            <div
              className={`p-3 rounded-2xl shadow-sm text-sm ${role === "lawyer" ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-card border rounded-tl-none"}`}
            >
              <p
                className={`font-semibold text-xs mb-1 ${role === "lawyer" ? "text-primary-foreground/80" : "text-blue-600 dark:text-blue-400"}`}
              >
                Lic. Martínez (Tú)
              </p>
              <p>
                Juan, buenas noticias. Como puedes ver en el resumen de arriba,
                nos dieron el tiempo extra que pedimos para recabar los videos
                de las cámaras.
              </p>
              <div
                className={`text-[10px] mt-1 flex items-center gap-1 justify-end ${role === "lawyer" ? "text-primary-foreground/70" : "text-muted-foreground"}`}
              >
                10:30 AM <CheckCheck size={12} />
              </div>
            </div>
          </div>

          {/* MENSAJE DEL CLIENTE */}
          <div
            className={`flex items-start gap-3 w-5/6 ${role === "client" ? "ml-auto flex-row-reverse" : ""}`}
          >
            <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center shrink-0">
              <User
                size={16}
                className="text-emerald-600 dark:text-emerald-400"
              />
            </div>
            <div
              className={`p-3 rounded-2xl shadow-sm text-sm ${role === "client" ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-card border rounded-tl-none"}`}
            >
              <p
                className={`font-semibold text-xs mb-1 ${role === "client" ? "text-primary-foreground/80" : "text-emerald-600 dark:text-emerald-400"}`}
              >
                Juan Becerril
              </p>
              <p>
                Excelente licenciado. ¿Necesitan que yo vaya a firmar algo para
                eso o ustedes se encargan?
              </p>
              <div
                className={`text-[10px] mt-1 flex items-center gap-1 justify-end ${role === "client" ? "text-primary-foreground/70" : "text-muted-foreground"}`}
              >
                10:45 AM
              </div>
            </div>
          </div>
        </div>

        {/* INPUT AREA (Ergonómica) */}
        <div className="p-4 bg-background border-t">
          {/* Toggle Modo IA vs Humano */}
          {role === "lawyer" && (
            <div className="flex items-center gap-2 mb-2">
              <button
                onClick={() => setChatMode("human")}
                className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${chatMode === "human" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-400" : "text-muted-foreground hover:bg-muted"}`}
              >
                Mensaje al Cliente
              </button>
              <button
                onClick={() => setChatMode("ai")}
                className={`text-xs px-3 py-1 rounded-full font-medium transition-colors flex items-center gap-1 ${chatMode === "ai" ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400 ring-1 ring-indigo-500/50" : "text-muted-foreground hover:bg-muted"}`}
              >
                <Sparkles size={12} /> Consultar al Expediente
              </button>
            </div>
          )}

          {/* Caja de Texto Inteligente */}
          <div
            className={`flex items-end gap-2 p-2 rounded-xl border transition-all ${
              chatMode === "ai"
                ? "border-indigo-300 dark:border-indigo-700 bg-indigo-50/50 dark:bg-indigo-950/20 shadow-[0_0_15px_rgba(99,102,241,0.1)]"
                : "bg-card focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/50"
            }`}
          >
            <button className="p-2 text-muted-foreground hover:text-foreground rounded-lg transition-colors shrink-0">
              <Paperclip size={20} />
            </button>

            <textarea
              className="flex-1 max-h-32 min-h-[44px] bg-transparent outline-none resize-none py-2 text-sm text-foreground placeholder:text-muted-foreground"
              placeholder={
                chatMode === "ai"
                  ? "Pregúntale a la IA sobre los documentos, fechas o estrategias del caso..."
                  : role === "lawyer"
                    ? "Escribe un mensaje a Juan Becerril..."
                    : "Escribe un mensaje a tu abogado..."
              }
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={1}
            />

            <button
              className={`p-2 rounded-lg text-white font-medium flex items-center justify-center shrink-0 transition-all ${
                message.length > 0
                  ? chatMode === "ai"
                    ? "bg-indigo-600 hover:bg-indigo-700"
                    : "bg-primary hover:bg-primary/90"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              <Send size={18} className={message.length > 0 ? "ml-1" : ""} />
            </button>
          </div>

          {chatMode === "ai" && (
            <p className="text-[10px] text-center mt-2 text-indigo-600/70 dark:text-indigo-400/70 font-medium">
              El cliente no verá los mensajes que envíes en este modo. Son
              consultas privadas al sistema.
            </p>
          )}
        </div>
      </div>
    </Layout>
  );
}
