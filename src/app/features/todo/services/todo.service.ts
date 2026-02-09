// core/services/todo.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { Todo } from '../models/todo.models';
import { HttpClient } from '@angular/common/http';
import { Observable, switchMap, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TodoService {
  constructor(private http: HttpClient) {}
  private todos = signal<Todo[]>([]);
  private filter = signal<string>('all');
  private search = signal<string>('');

  setSearch(term: string) {
    this.search.set(term.toLowerCase());
  }

  readonly todos$ = computed(() => {
    const f = this.filter();
    return this.todos().filter((t) =>
      f === 'all' ? true : f === 'active' ? !t.isCompleted : t.isCompleted,
    );
  });

  readonly visibleTodos = computed(() => {
    const todos = this.todos();
    const filter = this.filter();
    const search = this.search();

    return todos.filter((todo) => {
      // status filter
      const statusMatch =
        filter === 'all' ? true : filter === 'active' ? !todo.isCompleted : todo.isCompleted;

      // search filter
      const searchMatch = !search || todo.taskName.toLowerCase().includes(search);

      return statusMatch && searchMatch;
    });
  });

  init() {
    this.http.get<Todo[]>('https://localhost:7081/tasks').subscribe((todos) => {
      this.todos.set(todos);
    });
  }

  add(taskName: string) {
    const payload = {
      taskName,
      userId: 1,
    };

    this.http.post<Todo>('https://localhost:7081/tasks', payload).subscribe(() => {
      this.init();
    });
  }

  toggle(id: number) {
    this.http.get(`https://localhost:7081/tasks/${id}/toggle`).subscribe(() => {
      this.init();
    });
  }

  changeFilter(filterType: string) {
    this.filter.set(filterType);
  }

  deleteItem(id: number) {
    console.log('delete' + id);
    this.http.delete(`https://localhost:7081/tasks/${id}`).subscribe(() => {
      this.init();
    });
  }
}
