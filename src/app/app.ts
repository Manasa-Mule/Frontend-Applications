
import { Component } from '@angular/core';
import { ReactiveLoginForm } from './reactive-login-forms/reactive-login-forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveLoginForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

}
