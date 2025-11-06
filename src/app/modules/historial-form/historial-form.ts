import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router'; // Importamos Router
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms'; // Importamos Reactive Forms
import { HistorialService } from '../../core/services/historial.service';
import { Paciente } from '../../core/models/expediente.model'; // Usaremos Paciente

@Component({
  selector: 'app-historial-form',
  standalone: true,
  // ¡MUY IMPORTANTE! Añadir ReactiveFormsModule y RouterLink
  imports: [CommonModule, ReactiveFormsModule, RouterLink], 
  templateUrl: './historial-form.html',
  styleUrl: './historial-form.css'
})
export class HistorialForm {
  // 1. Inyectamos las herramientas
  private fb = inject(FormBuilder);
  private historialService = inject(HistorialService);
  private router = inject(Router);

  // 2. Creamos el "molde" del formulario
  //    (Aquí aún no tenemos los datos del paciente, los simularemos)
  public expedienteForm = this.fb.group({
    fecha: ['', [Validators.required]],
    veterinario: ['', [Validators.required]],
    diagnostico: ['', [Validators.required]],
    tratamiento: ['', [Validators.required]],
    peso: [null],
    temperatura: [null],
    sintomasReportados: [''],
    planTratamiento: [''],
    medicamentosPrescritos: [''],
    notasClinicas: [''],
  });

  // 3. Simulación de Pacientes (luego esto vendrá de un servicio)
  pacientesSimulados: Paciente[] = [
    { id: 1, nombre: 'Luna', especie: 'Gato', raza: 'Siamés' },
    { id: 2, nombre: 'Firulay', especie: 'Perro', raza: 'Dermatitis' },
    { id: 3, nombre: 'Pepelucho', especie: 'Perro', raza: 'Vacunación' }
  ];

  constructor() {
    // Por ahora, seleccionamos un paciente por defecto (Luna)
    // En un futuro, esto sería un buscador o un dropdown
  }

  /**
   * Se llama cuando el usuario envía el formulario
   */
  onSubmit(): void {
    // 4. Verificamos si el formulario es válido
    if (this.expedienteForm.invalid) {
      alert('Por favor, completa todos los campos obligatorios.');
      this.expedienteForm.markAllAsTouched(); // Muestra errores
      return;
    }

    // 5. Obtenemos los valores (y simulamos los que faltan)
    const formValue = this.expedienteForm.value;
    
    // --- ESTO ES TEMPORAL (SIMULADO) ---
    const pacienteSeleccionado = this.pacientesSimulados[0]; // Luna
    const nuevoId = Math.floor(Math.random() * 1000) + 10; // ID aleatorio
    const fechaCreacion = new Date().toISOString();
    // --- FIN DE SIMULACIÓN ---
    
    // 6. Creamos el objeto final (parcial, basado en el form)
    const nuevoExpediente = {
      id: nuevoId,
      fecha: formValue.fecha || '',
      paciente: pacienteSeleccionado,
      diagnostico: formValue.diagnostico || '',
      tratamiento: formValue.tratamiento || '',
      veterinario: formValue.veterinario || '',
      peso: formValue.peso || undefined,
      temperatura: formValue.temperatura || undefined,
      sintomasReportados: formValue.sintomasReportados || undefined,
      planTratamiento: formValue.planTratamiento || undefined,
      medicamentosPrescritos: formValue.medicamentosPrescritos || undefined,
      notasClinicas: formValue.notasClinicas || undefined,
      creadoPor: 'Administrador', // Simulado
      creadoEl: fechaCreacion,
    };

    // 7. Llamamos al servicio para guardar
    this.historialService.createHistorial(nuevoExpediente).subscribe({
      next: () => {
        alert('Expediente creado con éxito (simulado)');
        // 8. Navegamos de vuelta a la lista
        this.router.navigate(['/historial']);
      },
      error: (err) => {
        console.error('Error al crear expediente:', err);
        alert('Hubo un error al guardar.');
      }
    });
  }
}