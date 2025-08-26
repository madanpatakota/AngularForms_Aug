import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TdapproachComponent } from './tdapproach.component';

describe('TdapproachComponent', () => {
  let component: TdapproachComponent;
  let fixture: ComponentFixture<TdapproachComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TdapproachComponent]
    });
    fixture = TestBed.createComponent(TdapproachComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
