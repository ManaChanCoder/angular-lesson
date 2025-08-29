import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  books: string[] = ['Book 1', 'Book 2', 'Book 3'];
  newBook: string = '';

  addBook() {
    if (this.newBook.trim()) {
      this.books.push(this.newBook.trim());
      this.newBook = '';
    }
  }

  deleteBook(index: number) {
    this.books.splice(index, 1);
  }
}
