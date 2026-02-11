import { Component, inject } from '@angular/core';
import { NewTodoStore } from '../new-todo.store';
import { Observable, tap } from 'rxjs';

@Component({
  standalone: true,
  templateUrl: `./new-todo-search.component.html`,
  selector: 'app-new-todo-search',
})
export class NewTodoSearch {
  private readonly store = inject(NewTodoStore);

  change(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.store.setSearch(value);
  }
}
