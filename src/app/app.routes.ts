import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MesasComponent } from './pages/mesas/mesas.component';
import { AgregarMesaComponent } from './pages/mesas/agregar/agregar.component';
import { ListarComponent } from './pages/listar/listar.component';
import { AgregarComponent } from './pages/agregar/agregar.component';
import { EditarComponent } from './pages/editar/editar.component';
import { DetalleReservacionComponent } from './pages/detalle-reservacion/detalle-reservacion.component';

export const routes: Routes = [
    { path: 'home', component: HomeComponent },
    { path: 'mesas', component: MesasComponent },
    { path: 'mesas/agregar', component: AgregarMesaComponent },
    { path: 'reservaciones', component: ListarComponent },
    { path: 'reservaciones/agregar', component: AgregarComponent },
    { path: 'reservaciones/editar/:id', component: EditarComponent },
    { path: 'reservaciones/detalle/:id', component: DetalleReservacionComponent },
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: '**', redirectTo: '/home' }
];
