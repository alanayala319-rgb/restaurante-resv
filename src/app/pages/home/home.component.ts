import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MesasService } from '../../services/mesas';
import { ReservacionesService } from '../../services/reservaciones';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class HomeComponent implements OnInit {
  totalMesas: number = 0;
  totalReservaciones: number = 0;

  constructor(
    private mesasService: MesasService,
    private reservacionesService: ReservacionesService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadCounts();
  }

  loadCounts() {
    this.mesasService.getAll().subscribe({
      next: (res: any[]) => {
        this.totalMesas = res.length;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });

    this.reservacionesService.getAll().subscribe({
      next: (res: any[]) => {
        this.totalReservaciones = res.length;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }
}
