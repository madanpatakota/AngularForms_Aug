import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistraionFormComponent } from './registraion-form.component';

describe('RegistraionFormComponent', () => {
  let component: RegistraionFormComponent;
  let fixture: ComponentFixture<RegistraionFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RegistraionFormComponent]
    });
    fixture = TestBed.createComponent(RegistraionFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
