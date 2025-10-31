import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.html',
  styleUrls: ['./todo-form.css'],
  standalone: true,
  imports: [FormsModule]
})
export class TodoFormComponent {
  title = '';

  @Output() add = new EventEmitter<string>();

  submit() {
    if (!this.title.trim()) return;
    this.add.emit(this.title);
    this.title = '';
  }
}
