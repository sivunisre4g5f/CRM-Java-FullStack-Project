import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="text-center p-5 mt-5">
      <h1 class="display-4 fw-bold text-danger">404</h1>
      <p class="lead text-secondary mb-4">The page you are looking for does not exist.</p>
      <a routerLink="/dashboard" class="btn btn-primary">Go to Dashboard</a>
    </div>
  `
})
export class NotFoundComponent {}
