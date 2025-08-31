import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-welcome-user-page',
  imports: [],
  templateUrl: './welcome-user-page.component.html',
  styleUrl: './welcome-user-page.component.css',
})
export class WelcomeUserPageComponent {
  @Input() greetUser: string = '';
}
