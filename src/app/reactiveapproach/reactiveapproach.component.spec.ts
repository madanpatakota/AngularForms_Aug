import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactiveapproachComponent } from './reactiveapproach.component';

describe('ReactiveapproachComponent', () => {
  let component: ReactiveapproachComponent;
  let fixture: ComponentFixture<ReactiveapproachComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReactiveapproachComponent]
    });
    fixture = TestBed.createComponent(ReactiveapproachComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
