import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MesasService } from '../../services/mesas';

@Component({
  selector: 'app-mesas',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './mesas.html',
  styleUrls: ['./mesas.scss']
})
export class MesasComponent implements OnInit {

  tables: any[] = [];

  constructor(
    private mesasService: MesasService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadTables();
  }

  loadTables() {
    this.mesasService.getAll().subscribe({
      next: (res: any[]) => {
        console.log('Datos recibidos del backend:', res);
        this.tables = res;
        console.log('tables asignado:', this.tables);
        this.cdr.detectChanges(); // Forzar detección de cambios
      },
      error: (err: any) => console.error('Error al cargar mesas:', err)
    });
  }

  deleteTable(id: number) {
    if (confirm('¿Estás seguro de eliminar esta mesa?')) {
      this.mesasService.delete(id).subscribe({
        next: () => this.loadTables(),
        error: (err: any) => console.error(err)
      });
    }
  }

  freeTable(id: number) {
    if (confirm('¿Estás seguro de desocupar esta mesa?')) {
      this.mesasService.update(id, { estado: 'Disponible' }).subscribe({
        next: () => this.loadTables(),
        error: (err: any) => console.error(err)
      });
    }
  }
}
