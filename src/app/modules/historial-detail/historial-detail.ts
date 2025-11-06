import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router'; // Importamos ActivatedRoute y RouterLink
import { HistorialService } from '../../core/services/historial.service';
import { Expediente } from '../../core/models/expediente.model';
import { Observable, EMPTY } from 'rxjs';
import { switchMap, catchError } from 'rxjs/operators';

@Component({
  selector: 'app-historial-detail',
  standalone: true,
  imports: [CommonModule, RouterLink], // Añadimos RouterLink para el botón "Volver"
  templateUrl: './historial-detail.html',
  styleUrl: './historial-detail.css'
})
export class HistorialDetail {
  // 1. Inyectamos los servicios que necesitamos
  private route = inject(ActivatedRoute); // Para leer la URL
  private historialService = inject(HistorialService);
  
  // 2. Creamos un Observable para el expediente
  public expediente$: Observable<Expediente>;

  constructor() {
    // 3. LA MAGIA: Conectamos la URL al servicio
    this.expediente$ = this.route.paramMap.pipe(
      switchMap(params => {
        // Obtenemos el 'id' de la URL (ej: "4")
        const idStr = params.get('id'); 
        
        if (!idStr) {
          console.error('No se encontró ID en la ruta');
          return EMPTY; // Si no hay ID, detenemos todo
        }
        
        // Llamamos al servicio con el ID convertido a número
        return this.historialService.getHistorialById(Number(idStr)).pipe(
          catchError(err => {
            console.error('Error al cargar el expediente:', err);
            // Aquí podrías navegar a una página de "No Encontrado"
            return EMPTY;
          })
        );
      })
    );
  }
}