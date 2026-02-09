import { Injectable } from '@angular/core';
import { NewTodo } from '../models/newtodo.models';
import { ComponentStore } from '@ngrx/component-store';
import { exhaustMap, Observable, switchMap, tap, take, combineLatest } from 'rxjs';
import { NewTodoService } from '../services/new-todo.service';

export interface NewTodoState {
  newTodo: NewTodo[];

  page: number;
  pageSize: number;
  search: string;
  filterType: 'all' | 'active' | 'completed';
}

@Injectable()
export class NewTodoStore extends ComponentStore<NewTodoState> {
  constructor(private readonly newTodoService: NewTodoService) {
    super({
      newTodo: [],
      page: 1,
      pageSize: 3,
      search: '',
      filterType: 'all',
    });
  }

  readonly newTodo$: Observable<NewTodo[]> = this.select((state) => state.newTodo);
  readonly page$: Observable<number> = this.select((state) => state.page);
  readonly filterType$: Observable<string> = this.select((state) => state.filterType);
  readonly pageSize$: Observable<number> = this.select((state) => state.pageSize);

  //Updaters:
  readonly addTodoLocal = this.updater((state, todo: NewTodo) => ({
    ...state,
    newTodo: [...state.newTodo, todo],
  }));

  readonly removeTodoLocal = this.updater((state, id: string) => ({
    ...state,
    newTodo: state.newTodo.filter((t) => t.id !== id),
  }));

  readonly toggleTodoLocal = this.updater((state, id: string) => ({
    ...state,
    newTodo: state.newTodo.map((todo) =>
      todo.id === id ? { ...todo, taskCompleted: !todo.taskCompleted } : todo,
    ),
  }));
  readonly setPage = this.updater((state, page: number) => ({
    ...state,
    page,
  }));

  readonly setSearch = this.updater((state, search: string) => ({
    ...state,
    search,
  }));

  readonly setFilterType = this.updater((state, filterType: 'all' | 'active' | 'completed') => ({
    ...state,
    filterType,
  }));
  //=================================================
  readonly addNewTodo = this.effect<string>((taskName$) =>
    taskName$.pipe(
      exhaustMap((taskName) => {
        const todo: NewTodo = {
          id: '2',
          taskName,
          taskUserId: '1',
          taskCompleted: false,
        };

        // optimistic update
        this.addTodoLocal(todo);

        return this.newTodoService.add(todo).pipe(
          tap({
            error: () => this.removeTodo(todo.id), // rollback
          }),
        );
      }),
    ),
  );

  readonly removeTodo = this.effect<string>((id$) =>
    id$.pipe(
      exhaustMap((id) => {
        let removedTodo!: NewTodo;
        this.select((state) => state.newTodo)
          .pipe(take(1))
          .subscribe((todos) => {
            removedTodo = todos.find((t) => t.id === id)!;
          });

        // optimistic update
        this.removeTodoLocal(id);

        return this.newTodoService.deleteItem(id).pipe(
          tap({
            error: () => {
              if (removedTodo) {
                this.addTodoLocal(removedTodo);
              }
            },
          }),
        );
      }),
    ),
  );

  readonly toggleTodo = this.effect<string>((id$) =>
    id$.pipe(
      exhaustMap((id) => {
        // optimistic update
        this.toggleTodoLocal(id);

        return this.newTodoService.toggle(id).pipe(
          tap({
            error: () => {
              this.toggleTodoLocal(id);
            },
          }),
        );
      }),
    ),
  );

  readonly loadByFilter = this.effect<'all' | 'active' | 'completed'>((filter$) =>
    filter$.pipe(
      tap((filter) => this.setFilterType(filter)),
      switchMap((filter) =>
        this.page$.pipe(
          take(1),
          switchMap((page) =>
            this.pageSize$.pipe(
              take(1),
              switchMap((pageSize) => this.newTodoService.changeFilter(filter, page, pageSize)),
            ),
          ),
        ),
      ),
      tap((todos) => this.setTodos(todos)),
    ),
  );

  readonly setTodos = this.updater((state, todos: NewTodo[]) => ({
    ...state,
    newTodo: todos,
  }));

  readonly fetchAllNewTodo = this.effect<void>((trigger$) =>
    trigger$.pipe(
      exhaustMap(() =>
        this.newTodoService.fetchAllTodos().pipe(
          tap({
            next: (todo) => this.setTodos(todo),
            error: (error) => console.log(error),
          }),
        ),
      ),
    ),
  );

  readonly fetchPagedFilteredTodo = this.effect<void>((trigger$) =>
    trigger$.pipe(
      switchMap(() => combineLatest([this.filterType$, this.page$, this.pageSize$])),
      switchMap(([filterType, page, pageSize]) =>
        this.newTodoService.fetchPagedFilteredTodo(filterType, page, pageSize),
      ),
      tap((todos) => this.setTodos(todos)),
    ),
  );
}
