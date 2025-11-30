import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MesasService } from '../../../services/mesas';

@Component({
    selector: 'app-agregar-mesa',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './agregar.component.html',
    styleUrls: ['./agregar.component.scss']
})
export class AgregarMesaComponent {
    mesa = {
        nombre: '',
        capacidad: null,
        estado: 'Disponible'
    };

    constructor(private mesasService: MesasService, private router: Router) { }

    onSubmit() {
        if (this.mesa.nombre && this.mesa.capacidad) {
            this.mesasService.create(this.mesa).subscribe({
                next: () => {
                    alert('Mesa agregada correctamente');
                    this.router.navigate(['/mesas']);
                },
                error: (err) => {
                    console.error(err);
                    alert('Error al agregar la mesa');
                }
            });
        } else {
            alert('Por favor complete todos los campos requeridos');
        }
    }
}
