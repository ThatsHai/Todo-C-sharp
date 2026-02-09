// import { Component } from "@angular/core";
// import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
// import { fromEvent, debounceTime, of, switchMap, map, filter, distinctUntilChanged, scan, retryWhen, interval, delay, timer, delayWhen } from "rxjs";

// function fakeApiCall(value: string){
//     return of([])
// }

// @Component({
//   selector: 'app-learnrxjs',
//   imports: [],
//   templateUrl: "./learnrxjs.html",
//   styleUrl: './app.css',
//   standalone: true,
// })
// export class Learnrxjs {
//   constructor(){
//     fromEvent(document, 'click')
//       .pipe(
//         retryWhen((error) =>
//           error.pipe(
//             scan((totalRetry, error) => {
//               if (totalRetry > 3) {
//                 throw error;
//               }
//               return totalRetry + 1;
//             }, 0),
//             delayWhen((totalRetry) => timer(totalRetry * 1000)),
//           ),
//         ),
//         takeUntilDestroyed(),
//       )
//       .subscribe((result) => console.log(result));
//   }
// }

import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject, merge, of } from 'rxjs';
import { switchMap, map, startWith } from 'rxjs/operators';

@Component({
  standalone: true,
  selector: 'app-speed-click',
  template: `
    <h2>{{ character$ }}</h2>
    <button (click)="next$.next()">NEXT</button>
  `,
})
export class SpeedClickComponent {
  private http = inject(HttpClient);

  next$ = new Subject<void>();

  character$ = this.next$.pipe(
    startWith(null), // emit once on init
    switchMap(() => this.getRandomPerson()),
    map((person) => person.name),
  );

  private getRandomPerson() {
    const id = Math.floor(Math.random() * 83) + 1;
    return this.http.get<any>(`https://swapi.dev/api/people/${id}/`);
  }
}
