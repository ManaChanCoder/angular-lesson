import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookListComponent } from './book-list/book-list.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, BookListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  books = ['Book1', 'Book2', 'Book3'];
  title = 'Book Management';

  newBook: string = '';

  addBook(newBook: string) {
    if (newBook.trim()) {
      this.books.push(newBook.trim());
      this.newBook = '';
    }
  }

  deleteBook(index: number) {
    this.books.splice(index, 1);
  }
}
