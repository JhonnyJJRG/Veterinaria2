import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HistorialService } from '../../core/services/historial.service';
import { Observable, BehaviorSubject, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators'; // 'startWith' ya no es necesario aquí
import { Expediente } from '../../core/models/expediente.model';

@Component({
  selector: 'app-historial-list',
  standalone: true,
  imports: [CommonModule, RouterLink], 
  templateUrl: './historial-list.html',
  styleUrl: './historial-list.css'
})
export class HistorialList {
  // 1. Inyectamos el servicio
  private historialService = inject(HistorialService);

  // 2. Creamos "Subjects" para CADA filtro
  private searchTerm$ = new BehaviorSubject<string>('');
  private dateTerm$ = new BehaviorSubject<string>(''); // <-- NUEVO
  private vetTerm$ = new BehaviorSubject<string>('');   // <-- NUEVO

  // 3. Este observable para la plantilla sigue siendo el mismo
  public filteredExpedientes$: Observable<Expediente[]>;

  constructor() {
    // 4. Obtenemos el "chorro" original del servicio
    const expedientes$ = this.historialService.getHistorialList();

    // 5. LA MAGIA: Combinamos TODOS los "chorros"
    this.filteredExpedientes$ = combineLatest([
      expedientes$,         // El chorro de la lista completa
      this.searchTerm$,      // El chorro del término de búsqueda
      this.dateTerm$,        // El chorro de la fecha
      this.vetTerm$          // El chorro del veterinario
    ]).pipe(
      map(([expedientes, term, date, vet]) => {
        
        let filteredList = [...expedientes]; // Empezamos con la lista completa
        
        // --- Aplicamos filtro por Término General ---
        if (term) {
          const lowerTerm = term.toLowerCase();
          filteredList = filteredList.filter(exp => 
            exp.paciente.nombre.toLowerCase().includes(lowerTerm) ||
            exp.diagnostico.toLowerCase().includes(lowerTerm) ||
            exp.tratamiento.toLowerCase().includes(lowerTerm) ||
            exp.veterinario.toLowerCase().includes(lowerTerm)
          );
        }

        // --- Aplicamos filtro por Fecha ---
        if (date) {
          // Nota: El input type="date" devuelve 'YYYY-MM-DD'
          // Nuestros datos simulados también usan 'YYYY-MM-DD'
          filteredList = filteredList.filter(exp => exp.fecha === date);
        }

        // --- Aplicamos filtro por Veterinario ---
        if (vet) {
          const lowerVet = vet.toLowerCase();
          filteredList = filteredList.filter(exp => 
            exp.veterinario.toLowerCase().includes(lowerVet)
          );
        }

        return filteredList; // Devolvemos la lista filtrada
      })
    );
  }

  // --- Métodos que actualizan los "chorros" ---

  onSearch(event: Event): void {
    const term = (event.target as HTMLInputElement).value;
    this.searchTerm$.next(term);
  }

  // MÉTODO NUEVO para la fecha
  onDateChange(event: Event): void {
    const date = (event.target as HTMLInputElement).value;
    this.dateTerm$.next(date);
  }

  // MÉTODO NUEVO para el veterinario
  onVetSearch(event: Event): void {
    const vet = (event.target as HTMLInputElement).value;
    this.vetTerm$.next(vet);
  }

  // (El método eliminar no cambia)
  eliminar(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este expediente?')) {
      this.historialService.deleteHistorial(id).subscribe({
        next: () => console.log(`Expediente ${id} eliminado (simulado)`),
        error: (err) => console.error(err)
      });
    }
  }
}