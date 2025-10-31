import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../../models/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.css'],
  standalone: true,
  imports: [CommonModule]
})
export class TodoListComponent {
  @Input() todos: Todo[] = [];
  @Input() toggle!: (id: number) => void;
  @Input() delete!: (id: number) => void;
}
