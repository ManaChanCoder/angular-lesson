import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type TTask = {
  task: string;
  isCompleted: boolean;
};

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title: string = 'Task Manager App';
  tasks: TTask[] = [
    { task: 'Task 1', isCompleted: false },
    { task: 'Task 2', isCompleted: false },
    { task: 'Task 3', isCompleted: false },
  ];
  newTask: string = '';

  addTask(newTask: string) {
    if (newTask.trim()) {
      this.tasks.push({ task: newTask.trim(), isCompleted: false });
      this.newTask = '';
    }
  }
  toggleCompletion(index: number) {
    this.tasks[index].isCompleted = !this.tasks[index].isCompleted;
  }
  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }
}
