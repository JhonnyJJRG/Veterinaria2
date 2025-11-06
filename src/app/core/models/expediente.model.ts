// src/app/core/models/expediente.model.ts

/**
 * Modelo para la información del paciente (Mascota).
 * Basado en la tarjeta "Información del Paciente".
 */
export interface Paciente {
  id: number;
  nombre: string;
  especie: 'Gato' | 'Perro' | 'Otro';
  raza: string;
}

/**
 * Modelo para el registro de historial médico (Expediente).
 * Combina la vista de lista y la vista de detalle.
 */
export interface Expediente {
  id: number;
  fecha: string; // Ej: "30/10/2025"
  
  // --- Datos del Paciente ---
  paciente: Paciente; // Objeto anidado con info de la mascota

  // --- Datos de la Visita ---
  diagnostico: string;       // Ej: "pulgosa"
  tratamiento: string;       // Ej: "quitar las pulgas"
  veterinario: string;       // Ej: "Dr. Administrador" / "María González"
  
  // --- Detalles (para la vista "Expediente #4") ---
  peso?: number;               // Ej: 4.00
  temperatura?: number;        // Ej: 37.00
  sintomasReportados?: string; // Ej: "tiene pulgas"
  planTratamiento?: string;    // Ej: "quitar las pulgas" (puede ser el mismo)
  medicamentosPrescritos?: string; // Ej: "mata pulgas"
  notasClinicas?: string;      // Ej: "le quedan 5 vidas"
  
  // --- Info de Auditoría ---
  creadoPor?: string;        // Ej: "Administrador"
  creadoEl?: string;       // Ej: "30/10/2025 21:07"
}