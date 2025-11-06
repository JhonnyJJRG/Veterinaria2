import { Routes } from '@angular/router';
import { Home } from './modules/pages/home/home';
import { Gallery } from './modules/pages/gallery/gallery';
import { Mascotas } from './mascotas/mascotas-page';
import { Calendario } from './calendario/calendario';
import { Admin } from './admin/admin';
import {Citas} from './citas/citas';
import { HistorialList } from './modules/historial-list/historial-list';
import { HistorialDetail } from './modules/historial-detail/historial-detail';
import { HistorialForm } from './modules/historial-form/historial-form';

export const routes: Routes = [
  { path: '', component: Home },                         // Página principal
  { path: 'gallery', component: Gallery },                // Galería
  

  // Rutas para dueños y mascotas
  { path: 'mascotas', component: Mascotas },

  { path: 'citas', component: Citas },



  // 🔹 Nueva ruta para el panel del administrador
  { path: 'admin', component: Admin },

  // Nueva ruta para el calendario de citas
  { path: 'calendario', component: Calendario },

  { path: 'historial', component: HistorialList },     // La tabla (lista) 
  
  { path: 'historial/nuevo', component: HistorialForm },  
   // El formulario de creación
  { path: 'historial/:id', component: HistorialDetail },   // La vista de detalle (ej: /historial/4)// La vista de detalle (ej: /historial/4)

  // Redirección por defecto (si no se encuentra la ruta)
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
