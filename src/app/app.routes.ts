import { Routes } from '@angular/router';
import { roleGuard } from './services/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { 
    path: 'login', 
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage) 
  },
  { 
    path: 'panel', 
    loadComponent: () => import('./pages/panel/panel.page').then(m => m.PanelPage),
    canActivate: [roleGuard],
    data: { roles: ['Doctor', 'Recepcionista', 'Paciente'] } 
  },
  { 
    path: 'pacientes', 
    loadComponent: () => import('./pages/pacientes/pacientes.page').then(m => m.PacientesPage),
    canActivate: [roleGuard],
    data: { roles: ['Doctor'] } // Doctor lee/escribe. Paciente/Recepcionista fuera.
  },
  { 
    path: 'citas', 
    loadComponent: () => import('./pages/citas/citas.page').then(m => m.CitasPage),
    canActivate: [roleGuard],
    data: { roles: ['Doctor', 'Recepcionista', 'Paciente'] } // Todos acceden bajo su nivel
  },
  { 
    path: 'pagos', 
    loadComponent: () => import('./pages/pagos/pagos.page').then(m => m.PagosPage),
    canActivate: [roleGuard],
    data: { roles: ['Recepcionista'] } // Solo la Recepcionista (y Admin) gestiona caja
  },
  { 
    path: 'historial', 
    loadComponent: () => import('./pages/historial/historial.page').then(m => m.HistorialPage),
    canActivate: [roleGuard],
    data: { roles: ['Doctor', 'Paciente'] } // Doctor evoluciona, Paciente lee lo propio
  },
  { 
    path: 'tratamientos', 
    loadComponent: () => import('./pages/tratamientos/tratamientos.page').then(m => m.TratamientosPage),
    canActivate: [roleGuard],
    data: { roles: ['Doctor', 'Recepcionista'] }
  },
  { 
    path: 'reportes', 
    loadComponent: () => import('./pages/reportes/reportes.page').then(m => m.ReportesPage),
    canActivate: [roleGuard],
    data: { roles: [] } // Arreglo vacío = Nadie excepto el Administrador puede entrar
  },
  { 
    path: 'configuracion', 
    loadComponent: () => import('./pages/configuracion/configuracion.page').then(m => m.ConfiguracionPage),
    canActivate: [roleGuard],
    data: { roles: [] } // Solo Administrador
  },
  {
    path: 'citas',
    loadComponent: () => import('./pages/citas/citas.page').then( m => m.CitasPage)
  },
  {
    path: 'pacientes',
    loadComponent: () => import('./pages/pacientes/pacientes.page').then( m => m.PacientesPage)
  },
  {
    path: 'pagos',
    loadComponent: () => import('./pages/pagos/pagos.page').then( m => m.PagosPage)
  },
  {
    path: 'reportes',
    loadComponent: () => import('./pages/reportes/reportes.page').then( m => m.ReportesPage)
  },
  {
    path: 'historial',
    loadComponent: () => import('./pages/historial/historial.page').then( m => m.HistorialPage)
  },
  {
    path: 'tratamientos',
    loadComponent: () => import('./pages/tratamientos/tratamientos.page').then( m => m.TratamientosPage)
  },
  {
    path: 'configuracion',
    loadComponent: () => import('./pages/configuracion/configuracion.page').then( m => m.ConfiguracionPage)
  }
];