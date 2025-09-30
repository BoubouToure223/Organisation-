import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Parrainages } from './parrainages';

describe('Parrainages', () => {
  let component: Parrainages;
  let fixture: ComponentFixture<Parrainages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Parrainages]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Parrainages);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
