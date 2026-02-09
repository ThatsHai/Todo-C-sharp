import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewTodoStore } from '../new-todo.store';
import { take } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-pagination-buttons',
  imports: [CommonModule],
  template: `
    <div class="flex items-center gap-3">
      <button type="button" (click)="prev()" [disabled]="(page$ | async)! <= 1">&lt;</button>

      <span>Page {{ page$ | async }}</span>

      <button type="button" (click)="next()">&gt;</button>
    </div>
  `,
})
export class PaginationButtonsComponent {
  private store = inject(NewTodoStore);

  readonly page$ = this.store.page$;

  prev() {
    this.page$
      .pipe(take(1))
      .subscribe((page) => {
        if (page > 1) {
          this.store.setPage(page - 1);
        }
      })
      .unsubscribe();
  }

  next() {
    this.page$
      .pipe(take(1))
      .subscribe((page) => {
        this.store.setPage(page + 1);
      })
      .unsubscribe();
  }
}
