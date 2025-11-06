import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { Expediente, Paciente } from '../models/expediente.model'; // <-- Importamos

// --- DATOS SIMULADOS (MOCK DATA) ---
// Basados 100% en tus capturas de pantalla
const PACIENTES_MOCK: Paciente[] = [
  { id: 1, nombre: 'Luna', especie: 'Gato', raza: 'Siamés' },
  { id: 2, nombre: 'Firulay', especie: 'Perro', raza: 'Dermatitis' }, // Asumiendo raza, no diagnóstico
  { id: 3, nombre: 'Pepelucho', especie: 'Perro', raza: 'Vacunación' } // Asumiendo raza
];

const EXPEDIENTES_MOCK: Expediente[] = [
  {
    id: 4,
    fecha: '2025-10-30', // Usar formato ISO es mejor
    paciente: PACIENTES_MOCK[0], // Luna
    diagnostico: 'pulgosa',
    tratamiento: 'quitar las pulgas',
    veterinario: 'Administrador',
    // Detalles
    peso: 4.00,
    temperatura: 37.00,
    sintomasReportados: 'tiene pulgas',
    planTratamiento: 'quitar las pulgas',
    medicamentosPrescritos: 'mata pulgas',
    notasClinicas: 'le quedan 5 vidas',
    creadoPor: 'Administrador',
    creadoEl: '2025-10-30T21:07:00'
  },
  {
    id: 2,
    fecha: '2025-10-27',
    paciente: PACIENTES_MOCK[1], // Firulay
    diagnostico: 'Dermatitis alérgica',
    tratamiento: 'Tratamiento tópico con crema antiinflamatoria',
    veterinario: 'María González',
    // No tenemos detalles, así que se quedan undefined
  },
  {
    id: 3,
    fecha: '2025-09-30',
    paciente: PACIENTES_MOCK[0], // Luna (se repite, es correcto)
    diagnostico: 'Chequeo preventivo',
    tratamiento: 'Desparasitación',
    veterinario: 'Dr. Juan Pérez',
  },
  {
    id: 1,
    fecha: '2025-08-30',
    paciente: PACIENTES_MOCK[2], // Pepelucho
    diagnostico: 'Vacunación completa',
    tratamiento: 'Vacunación antirrábica y múltiple',
    veterinario: 'Dr. Juan Pérez',
  }
  
];
// --- FIN DE DATOS SIMULADOS ---


@Injectable({
  providedIn: 'root'
})
export class HistorialService {

  // Usamos BehaviorSubject para que la lista sea "reactiva".
  // Si añadimos o eliminamos algo, todos los componentes se enteran.
  private _expedientes$ = new BehaviorSubject<Expediente[]>(EXPEDIENTES_MOCK);

  // El Observable público que consumirán los componentes
  public expedientes$ = this._expedientes$.asObservable();

  constructor() { }

  /**
   * Obtiene la lista completa de expedientes.
   * (Simula una llamada GET a /expedientes)
   */
  getHistorialList(): Observable<Expediente[]> {
    // Devolvemos el observable público
    return this.expedientes$;
  }

  /**
   * Obtiene un expediente específico por su ID.
   * (Simula una llamada GET a /expedientes/:id)
   */
  getHistorialById(id: number): Observable<Expediente> {
    const expediente = this._expedientes$.getValue().find(e => e.id === id);
    
    if (expediente) {
      return of(expediente); // 'of()' envuelve el valor en un Observable
    } else {
      return throwError(() => new Error('Expediente no encontrado'));
    }
  }

  /**
   * Elimina un expediente por su ID.
   * (Simula una llamada DELETE a /expedientes/:id)
   */
  deleteHistorial(id: number): Observable<void> {
    const listaActual = this._expedientes$.getValue();
    const nuevaLista = listaActual.filter(e => e.id !== id);
    
    this._expedientes$.next(nuevaLista); // Actualizamos el BehaviorSubject
    
    return of(undefined); // Devolvemos un observable vacío (éxito)
  }

  createHistorial(expediente: Expediente): Observable<Expediente> {
    const listaActual = this._expedientes$.getValue();
    
    // Añadimos el nuevo expediente al INICIO de la lista
    const nuevaLista = [expediente, ...listaActual];
    
    this._expedientes$.next(nuevaLista); // Actualizamos el BehaviorSubject
    
    return of(expediente); // Devolvemos el nuevo expediente
  }
}