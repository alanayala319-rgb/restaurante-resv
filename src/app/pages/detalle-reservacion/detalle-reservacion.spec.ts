import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleReservacion } from './detalle-reservacion';

describe('DetalleReservacion', () => {
  let component: DetalleReservacion;
  let fixture: ComponentFixture<DetalleReservacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleReservacion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalleReservacion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
