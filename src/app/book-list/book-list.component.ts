import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css',
})
export class BookListComponent {
  @Input() books: string[] = [];
  @Output() removeBook = new EventEmitter<number>();

  onDeleteBook(index: number) {
    this.removeBook.emit(index);
  }
}
