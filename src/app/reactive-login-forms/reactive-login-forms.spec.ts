import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactiveLoginForm } from './reactive-login-forms';

describe('ReactiveLoginForms', () => {
  let component: ReactiveLoginForm;
  let fixture: ComponentFixture<ReactiveLoginForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveLoginForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ReactiveLoginForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
