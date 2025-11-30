import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ReservacionesService } from '../../services/reservaciones';
import { MesasService } from '../../services/mesas';

@Component({
  selector: 'app-agregar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './agregar.html',
  styleUrls: ['./agregar.scss']
})
export class AgregarComponent implements OnInit {

  reservation = {
    nombre: '',
    telefono: '',
    fecha: '',
    hora: '',
    num_personas: 1,
    mesa_id: null as number | null
  };

  mesas: any[] = [];

  constructor(
    private reservacionesService: ReservacionesService,
    private mesasService: MesasService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadMesas();
  }

  loadMesas() {
    this.mesasService.getAll().subscribe({
      next: (res: any[]) => {
        this.mesas = res.filter(m => m.estado === 'Disponible');
      },
      error: (err) => console.error(err)
    });
  }

  submitForm() {
    const data = {
      ...this.reservation,
      personas: this.reservation.num_personas
    };

    this.reservacionesService.create(data).subscribe({
      next: () => {
        alert('Reservación creada exitosamente');
        this.router.navigate(['/reservaciones']);
      },
      error: (err: any) => {
        console.error(err);
        alert('Error al crear la reservación');
      }
    });
  }

  resetForm() {
    this.reservation = {
      nombre: '',
      telefono: '',
      fecha: '',
      hora: '',
      num_personas: 1,
      mesa_id: null
    };
  }
}

