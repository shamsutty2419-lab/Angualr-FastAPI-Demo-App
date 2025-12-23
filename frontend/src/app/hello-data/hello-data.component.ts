import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-hello-data',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-5 text-center">
      <div class="card shadow-sm">
        <div class="card-body">
          <h2 class="card-title text-primary">Frontend-Backend Connection</h2>
          <p class="card-text fs-4">Data from FastAPI: <span class="badge bg-secondary">{{ message }}</span></p>
          <button class="btn btn-primary btn-lg" (click)="fetchData()">Refresh Data</button>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class HelloDataComponent {
  http = inject(HttpClient);
  message = 'Loading...';

  constructor() {
    // this.fetchData();
    console.log({ message: this.message });

  }

  fetchData() {
    this.http.get<{ message: string }>('http://localhost:8000/api/data')
      .subscribe({
        next: (data) => {
          console.log({ message: data.message });

          this.message = data.message
        },

        error: (err) => {
          console.error(err);
          this.message = 'Error fetching data';
        }


      });
  }
}
