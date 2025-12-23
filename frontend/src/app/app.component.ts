import { Component } from '@angular/core';
import { HelloDataComponent } from './hello-data/hello-data.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HelloDataComponent],
  template: `
    <h1>Welcome to {{title}}!</h1>
    <app-hello-data></app-hello-data>
  `,
  styles: [],
})
export class AppComponent {
  title = 'frontend';
}
