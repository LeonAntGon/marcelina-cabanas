"use client";

import { useState } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { es } from "react-day-picker/locale";
import { differenceInCalendarDays, format, startOfDay } from "date-fns";
import { whatsappUrl } from "@/lib/site";

// Sin integración con Zentt por ahora: la consulta se envía por WhatsApp.
// Cuando se conecte, reemplazar el envío en `enviar` y cargar fechas ocupadas.

const inicial = {
  nombre: "", telefono: "", email: "", adultos: 2, ninos: 0,
  mascotas: false, mascotasDetalle: "", motivo: "", notas: "",
};

function Contador({ label, value, min, onChange }: { label: string; value: number; min: number; onChange: (v: number) => void }) {
  return (
    <div className="contador">
      <span>{label}</span>
      <div>
        <button type="button" aria-label={`Restar ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <output aria-live="polite">{value}</output>
        <button type="button" aria-label={`Sumar ${label.toLowerCase()}`} disabled={value >= 10} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}

export default function ContactForm() {
  const [rango, setRango] = useState<DateRange | undefined>();
  const [form, setForm] = useState(inicial);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [enlace, setEnlace] = useState("");

  const cambiar = (patch: Partial<typeof inicial>) => {
    setForm((f) => ({ ...f, ...patch }));
    setErrores({});
    setEnlace("");
  };

  const noches = rango?.from && rango.to ? differenceInCalendarDays(rango.to, rango.from) : 0;

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (noches < 1) err.fechas = "Elegí el día de llegada y el de salida.";
    if (!form.nombre.trim()) err.nombre = "Ingresá tu nombre y apellido.";
    if (form.telefono.replace(/\D/g, "").length < 8) err.telefono = "Ingresá un número con código de área.";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = "Revisá el email, parece incompleto.";
    setErrores(err);
    const primero = Object.keys(err)[0];
    if (primero) {
      document.getElementById(`campo-${primero}`)?.focus();
      return;
    }

    const lineas = [
      "Hola, quiero consultar disponibilidad en La Marcelina.",
      `Llegada: ${format(rango!.from!, "dd/MM/yyyy")}`,
      `Salida: ${format(rango!.to!, "dd/MM/yyyy")} (${noches} ${noches === 1 ? "noche" : "noches"})`,
      `Adultos: ${form.adultos}, niños: ${form.ninos}`,
      `Nombre: ${form.nombre.trim()}`,
      `Teléfono: ${form.telefono.trim()}`,
      form.email && `Email: ${form.email}`,
      form.mascotas && `Mascotas: ${form.mascotasDetalle.trim() || "sí"}`,
      form.motivo && `Motivo del viaje: ${form.motivo}`,
      form.notas.trim() && `Notas: ${form.notas.trim()}`,
    ].filter(Boolean);
    const url = whatsappUrl(lineas.join("\n"));
    setEnlace(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const error = (campo: string) =>
    errores[campo] && <p className="error" id={`error-${campo}`} role="alert">{errores[campo]}</p>;
  const aria = (campo: string) => ({
    id: `campo-${campo}`,
    "aria-invalid": Boolean(errores[campo]),
    "aria-describedby": errores[campo] ? `error-${campo}` : undefined,
  });

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <fieldset id="campo-fechas" tabIndex={-1}>
        <legend>Llegada y salida</legend>
        <DayPicker mode="range" min={1} locale={es} selected={rango} onSelect={(r) => { setRango(r); cambiar({}); }} disabled={{ before: startOfDay(new Date()) }} />
        <p className="resumen" aria-live="polite">
          {noches > 0
            ? `${format(rango!.from!, "dd/MM")} al ${format(rango!.to!, "dd/MM")}, ${noches} ${noches === 1 ? "noche" : "noches"}`
            : "Marcá primero la llegada y después la salida."}
        </p>
        {error("fechas")}
      </fieldset>

      <div className="dos">
        <Contador label="Adultos" value={form.adultos} min={1} onChange={(adultos) => cambiar({ adultos })} />
        <Contador label="Niños" value={form.ninos} min={0} onChange={(ninos) => cambiar({ ninos })} />
      </div>

      <label>Nombre y apellido
        <input {...aria("nombre")} autoComplete="name" value={form.nombre} onChange={(e) => cambiar({ nombre: e.target.value })} />
      </label>
      {error("nombre")}

      <label>WhatsApp
        <input {...aria("telefono")} type="tel" autoComplete="tel" placeholder="11 1234-5678" value={form.telefono} onChange={(e) => cambiar({ telefono: e.target.value })} />
      </label>
      {error("telefono")}

      <label>Email (opcional)
        <input {...aria("email")} type="email" autoComplete="email" value={form.email} onChange={(e) => cambiar({ email: e.target.value })} />
      </label>
      {error("email")}

      <label className="casilla">
        <input type="checkbox" checked={form.mascotas} onChange={(e) => cambiar({ mascotas: e.target.checked })} />
        Viajamos con mascotas
      </label>
      {form.mascotas && (
        <label>Qué mascota llevás
          <input maxLength={150} value={form.mascotasDetalle} onChange={(e) => cambiar({ mascotasDetalle: e.target.value })} />
        </label>
      )}

      <label>Motivo del viaje (opcional)
        <select value={form.motivo} onChange={(e) => cambiar({ motivo: e.target.value })}>
          <option value="">Elegí una opción</option>
          <option>Vacaciones</option>
          <option>Trabajo</option>
          <option>Escapada en pareja</option>
          <option>Familia</option>
          <option>Otro</option>
        </select>
      </label>

      <label>Notas (opcional)
        <textarea rows={3} maxLength={500} value={form.notas} onChange={(e) => cambiar({ notas: e.target.value })} />
      </label>

      <button type="submit" className="boton boton-verde enviar">Enviar consulta por WhatsApp</button>
      {enlace && (
        <p className="resumen" role="status">
          Si WhatsApp no se abrió, <a href={enlace} target="_blank" rel="noopener noreferrer">abrilo desde acá</a>.
        </p>
      )}
      <p className="nota">No se cobra nada ahora. La disponibilidad y el precio se confirman por WhatsApp.</p>
    </form>
  );
}
