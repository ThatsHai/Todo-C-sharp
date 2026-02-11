import { HttpClient } from '@angular/common/http';
import { Injectable, signal, computed } from '@angular/core';
import { NewTodo } from '../models/newtodo.models';
import { Observable } from 'rxjs';
import { tap } from 'rxjs';
import { CreateNewTodoDto } from '../models/create-newtodo-dto.models';

@Injectable({ providedIn: 'root' })
export class NewTodoService {
  constructor(private http: HttpClient) {}

  private todos = signal<NewTodo[]>([]);
  private filter = signal<'all' | 'active' | 'completed'>('all');
  private search = signal<string>('');

  readonly visibleTodos = computed(() => {
    const todos = this.todos();
    const filter = this.filter();
    const search = this.search();

    return todos.filter((todo) => {
      const statusMatch =
        filter === 'all' ? true : filter === 'active' ? !todo.taskCompleted : todo.taskCompleted;

      const searchMatch = !search || todo.taskName.toLowerCase().includes(search);

      return statusMatch && searchMatch;
    });
  });

  init() {
    // this.http
    //   .get<NewTodo[]>('https://localhost:7081/newTasks')
    //   .subscribe((todos) => this.todos.set(todos));
    this.fetchAllTodos().subscribe({
      next: (todos) => {
        console.log('Component received:', todos);
      },
      error: (err) => {
        console.error('API error:', err);
      },
    });
  }

  add(task: CreateNewTodoDto) {
    return this.http.post<NewTodo>('https://localhost:7081/newTasks', task);
  }

  toggle(id: string) {
    return this.http.get(`https://localhost:7081/newTasks/toggle/${id}`, {});
  }

  deleteItem(id: string) {
    return this.http.delete(`https://localhost:7081/newTasks/${id}`);
  }

  fetchAllTodos(): Observable<NewTodo[]> {
    return this.http.get<NewTodo[]>('https://localhost:7081/newTasks').pipe(
      tap((todos: NewTodo[]) => {
        console.log('API response:', todos);
      }),
    );
  }

  changeFilter(filterType: string, page: number, pageSize: number): Observable<NewTodo[]> {
    return this.http.get<NewTodo[]>(
      `https://localhost:7081/newTasks?page=${page}&pageSize=${pageSize}&status=${filterType}`,
    );
  }

  fetchPagedFilteredTodo(filterType: string = 'active', search: string, page: number, pageSize: number) {
    return this.http.get<NewTodo[]>(
      `https://localhost:7081/newTasks?page=${page}&taskName=${search}&pageSize=${pageSize}&status=${filterType}`,
    );
  }
}
