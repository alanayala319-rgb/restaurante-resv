import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReservacionesService } from '../../services/reservaciones';

@Component({
  selector: 'app-listar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listar.html',
  styleUrls: ['./listar.scss']
})
export class ListarComponent implements OnInit {
  reservaciones: any[] = [];

  constructor(
    private reservacionesService: ReservacionesService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadReservaciones();
  }

  loadReservaciones() {
    this.reservacionesService.getAll().subscribe({
      next: (res: any) => {
        this.reservaciones = res;
        this.cdr.detectChanges();
      },
      error: (err: any) => console.error(err)
    });
  }

  deleteReservacion(id: number) {
    if (confirm('¿Estás seguro de eliminar esta reservación?')) {
      this.reservacionesService.delete(id).subscribe({
        next: () => this.loadReservaciones(),
        error: (err: any) => console.error(err)
      });
    }
  }
}
