import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Todo } from '../models/todo';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: Todo[] = [];
  private todos$ = new BehaviorSubject<Todo[]>(this.todos);

  getTodos() {
    return this.todos$.asObservable();
  }

  addTodo(title: string) {
    const newTodo: Todo = {
      id: this.todos.length + 1,
      title,
      completed: false,
      createdAt: new Date()
    };
    this.todos.push(newTodo);
    this.todos$.next(this.todos);
  }

  toggleTodo(id: number) {
    this.todos = this.todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this.todos$.next(this.todos);
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    this.todos$.next(this.todos);
  }

  getTodosByNewest() {
    return this.todos$.asObservable().pipe(
      map(todos => [...todos].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()))
    );
  }

  getTodosByOldest() {
    return this.todos$.asObservable().pipe(
      map(todos => [...todos].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime()))
    );
  }

}
