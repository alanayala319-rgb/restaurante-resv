import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReservacionesService } from '../../services/reservaciones';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-editar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './editar.html',
  styleUrls: ['./editar.scss']
})
export class EditarComponent implements OnInit {

  id!: number;

  form: any = {
    cliente_id: '',
    mesa_id: '',
    fecha: '',
    hora: '',
    personas: ''
  };

  constructor(
    private route: ActivatedRoute,
    private reservacionesService: ReservacionesService
  ) { }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadReservation();
  }

  loadReservation() {
    this.reservacionesService.getById(this.id).subscribe({
      next: (res: any) => {
        this.form = res;
      },
      error: (err: any) => console.error(err)
    });
  }

  update() {
    this.reservacionesService.update(this.id, this.form).subscribe({
      next: () => alert('Reservation updated successfully'),
      error: (err: any) => console.error(err)
    });
  }
}
