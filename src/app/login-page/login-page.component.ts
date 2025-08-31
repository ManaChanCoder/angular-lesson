import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-page',
  imports: [CommonModule, FormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css',
})
export class LoginPageComponent {
  username: string = '';
  password: string = '';

  @Output() onLogin = new EventEmitter<{
    username: string;
    password: string;
  }>();

  loginForm() {
    this.onLogin.emit({ username: this.username, password: this.password });
    this.username = '';
    this.password = '';
  }
}
