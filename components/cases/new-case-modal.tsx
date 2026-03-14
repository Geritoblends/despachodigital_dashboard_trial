"use client";

import React from "react";
import { Plus } from "lucide-react";
import { ResponsiveModal } from "@/components/responsive-modal";
import { Button } from "@/components/ui/button";

export function NewCaseModal() {
  const [open, setOpen] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to create case would go here
    setOpen(false);
  };

  return (
    <ResponsiveModal
      title="Nuevo Expediente"
      description="Ingresa los datos generales para crear un nuevo caso."
      trigger={
        <Button className="flex items-center gap-2">
          <Plus size={16} /> Nuevo Caso
        </Button>
      }
      open={open}
      onOpenChange={setOpen}
    >
      <form onSubmit={handleSubmit} className="space-y-4 py-4">
        <div className="space-y-2">
          <label htmlFor="victim" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Nombre de la Víctima
          </label>
          <input
            id="victim"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Ej. Juan Pérez"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="accused" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Nombre del Imputado
          </label>
          <input
            id="accused"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Ej. Pedro López"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="party" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Representación (Nuestra Parte)
          </label>
          <div className="relative">
            <select
                id="party"
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none"
            >
                <option value="defense">Defensa</option>
                <option value="prosecution">Asesor Jurídico / Fiscalía</option>
            </select>
            {/* Custom arrow for select if needed, but native is fine for MVP */}
          </div>
        </div>
        <div className="flex justify-end pt-4">
          <Button type="submit">Crear Expediente</Button>
        </div>
      </form>
    </ResponsiveModal>
  );
}
