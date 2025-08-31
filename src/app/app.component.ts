import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginPageComponent } from './login-page/login-page.component';
import { WelcomeUserPageComponent } from './welcome-user-page/welcome-user-page.component';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FormsModule,
    LoginPageComponent,
    WelcomeUserPageComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title: string = 'Login - Greet';

  username: string = 'ManachanCoder';
  password: string = 'manachan123';
  greetUser: string = '';

  login(user: string, pass: string) {
    if (user !== this.username || pass !== this.password) {
      alert('Invalid Credentials!');
      return;
    } else if (user === this.username && pass === this.password) {
      this.greetUser = user;
    } else {
      alert('Something went wrong!');
      return;
    }
  }
}
