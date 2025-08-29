import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Welcom Angular';

  aboutLesson() {
    this.title = 'This is my first Angular Lesson!';
  }
  greeting() {
    this.title = 'Hello, Angular!';
  }
}
