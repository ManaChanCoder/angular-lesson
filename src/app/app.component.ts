import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

type TTask = {
  task: string;
  isCompleted: boolean;
};

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title: string = 'Task Manager App';
  count: number = 0;

  incrementCount() {
    this.count += 1;
  }
  decrementCount() {
    if (this.count >= 1) {
      this.count -= 1;
    }
  }
  resetCount() {
    this.count = 0;
  }
}
