
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-reactive-login-forms',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-login-forms.html',
  styleUrl: './reactive-login-forms.css'
})

export class ReactiveLoginForm {

  loginForm: FormGroup;

  constructor() {
    this.loginForm = new FormGroup({

      username: new FormControl('', [
        Validators.maxLength(25),
        Validators.required,
        Validators.email
      ]),

      password: new FormControl('', [
        Validators.required,
        Validators.maxLength(6)
      ])

    });
  }
  

  handleLogin() {
    if (this.loginForm.valid) {
      console.log(this.loginForm.value);
    } else {
      console.log('Please enter valid details');
    }
  }
}
