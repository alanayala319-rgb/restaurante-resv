import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReservacionesService } from '../../services/reservaciones';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-detalle-reservacion',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detalle-reservacion.html',
  styleUrls: ['./detalle-reservacion.scss']
})
export class DetalleReservacionComponent implements OnInit {

  reservation: any = {};

  constructor(
    private route: ActivatedRoute,
    private reservacionesService: ReservacionesService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.reservacionesService.getById(id).subscribe({
      next: (res: any) => {
        this.reservation = res;
      },
      error: (err: any) => console.error(err)
    });
  }
}
