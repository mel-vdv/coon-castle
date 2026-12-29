import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdoptesComponent } from './adoptes.component';

describe('AdoptesComponent', () => {
  let component: AdoptesComponent;
  let fixture: ComponentFixture<AdoptesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdoptesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdoptesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
