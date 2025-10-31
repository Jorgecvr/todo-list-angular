import { Component } from '@angular/core';
import { TodoService } from './services/todo';
import { TodoFormComponent } from './components/todo-form/todo-form';
import { TodoListComponent } from './components/todo-list/todo-list';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Todo } from './models/todo';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [CommonModule, TodoFormComponent, TodoListComponent],
})
export class AppComponent {
  todos!: Observable<Todo[]>; 

  activeSort: 'newest' | 'oldest' = 'newest';

  constructor(private todoService: TodoService) {
    this.todos = this.todoService.getTodos();
  }

  addTodo(title: string) {
    this.todoService.addTodo(title);
  }

  toggleTodo(id: number) {
    this.todoService.toggleTodo(id);
  }

  deleteTodo(id: number) {
    this.todoService.deleteTodo(id);
  }

  showNewest() {
    this.todos = this.todoService.getTodosByNewest();
    this.activeSort = 'newest';
  }

  showOldest() {
    this.todos = this.todoService.getTodosByOldest();
    this.activeSort = 'oldest';
  }
}
