import { TestBed } from '@angular/core/testing';

import { Reservaciones } from './reservaciones';

describe('Reservaciones', () => {
  let service: Reservaciones;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Reservaciones);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
