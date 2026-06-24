import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

// 📦 Importamos todos los componentes de Ionic necesarios para las tarjetas y el menú
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonButtons,
  IonIcon
} from '@ionic/angular/standalone';

// 🎨 Importación de iconos nativos de Ionic
import { addIcons } from 'ionicons';
import { logOutOutline } from 'ionicons/icons';

@Component({
  selector: 'app-panel',
  templateUrl: './panel.page.html',
  styleUrls: ['./panel.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonButtons,
    IonIcon
  ]
})
export class PanelPage implements OnInit {

  // 🔑 Propiedad para almacenar el rol del usuario firmado
  rolUsuario: string = '';

  // 📋 Lista maestra de opciones con sus respectivos roles permitidos
  // Arreglo vacío en rolesPermitidos significa que es exclusivo del Administrador
  private opcionesMenuCompleto = [
    { titulo: 'Pacientes', icono: '👨‍⚕️', descripcion: 'Registro, altas y expedientes clínicos.', ruta: '/pacientes', rolesPermitidos: ['Doctor'] },
    { titulo: 'Citas', icono: '📅', descripcion: 'Agenda médica y control de horarios.', ruta: '/citas', rolesPermitidos: ['Doctor', 'Recepcionista', 'Paciente'] },
    { titulo: 'Tratamientos', icono: '🦷', descripcion: 'Catálogo de procedimientos y costos.', ruta: '/tratamientos', rolesPermitidos: ['Doctor', 'Recepcionista'] },
    { titulo: 'Pagos', icono: '💳', descripcion: 'Control de abonos, caja e ingresos.', ruta: '/pagos', rolesPermitidos: ['Recepcionista'] },
    { titulo: 'Historial Clínico', icono: '📋', descripcion: 'Antecedentes odontológicos y evolución.', ruta: '/historial', rolesPermitidos: ['Doctor', 'Paciente'] },
    { titulo: 'Reportes', icono: '📊', descripcion: 'Estadísticas mensuales del consultorio.', ruta: '/reportes', rolesPermitidos: [] },
    { titulo: 'Configuración', icono: '⚙️', descripcion: 'Ajustes del sistema y roles de usuario.', ruta: '/configuracion', rolesPermitidos: [] }
  ];

  // 🏛️ Esta estructura se enlazará al HTML mediante el *ngFor
  opcionesMenu: any[] = [];

  constructor(
    private authService: AuthService, // Inyectamos el servicio de Firebase
    private router: Router             // Inyectamos el enrutador de Angular
  ) { 
    // Registramos el icono de cerrar sesión para que se pueda visualizar en el HTML
    addIcons({ logOutOutline });
  }

  ngOnInit() {
    // 1. Recuperamos de manera segura el rol que el AuthService guardó al hacer Login
    this.rolUsuario = this.authService.getRol() || 'Paciente';

    console.log('Rol autenticado en el Panel:', this.rolUsuario);

    // 2. Filtramos los componentes del DOM basándonos en los privilegios (Seguridad en la Interfaz)
    if (this.rolUsuario === 'Administrador') {
      // El Administrador goza de Acceso Total automático a todas las tarjetas
      this.opcionesMenu = this.opcionesMenuCompleto;
    } else {
      // Para los demás roles, barremos la lista y solo inyectamos las tarjetas donde esté autorizado su rol
      this.opcionesMenu = this.opcionesMenuCompleto.filter(opcion => 
        opcion.rolesPermitidos.includes(this.rolUsuario)
      );
    }
  }

  // 🔄 Manejador para navegar a las secciones de forma segura
  navegarA(ruta: string) {
    console.log('Navegando de forma segura a:', ruta);
    // Activamos la redirección real. El RoleGuard se encargará de interceptar si intentan forzar la URL
    this.router.navigate([ruta]);
  }

  // 🚪 Cerrar Sesión interactivo con Firebase
  async cerrarSesion() {
    try {
      await this.authService.logout();
      console.log('Sesión destruida con éxito.');
      // Redirige al login de inmediato de forma segura
      this.router.navigate(['/login']);
    } catch (error) {
      console.error('Error al intentar cerrar sesión:', error);
    }
  }

}