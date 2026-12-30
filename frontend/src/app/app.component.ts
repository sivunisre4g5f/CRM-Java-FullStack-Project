import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="d-flex flex-column flex-md-row min-vh-100">
      <aside *ngIf="isLoggedIn()" class="sidebar p-3 flex-shrink-0 d-flex flex-column">
        <div class="brand fs-4 mb-4">◈ CRM WORKSPACE</div>
        <div class="small text-uppercase text-secondary mb-2">Workspace</div>
        <a routerLink="/dashboard" routerLinkActive="active">▦ Dashboard</a>
        <a routerLink="/companies" routerLinkActive="active">▣ Companies</a>
        <a routerLink="/contacts" routerLinkActive="active">♙ Contacts</a>
        <a routerLink="/leads" routerLinkActive="active">◎ Leads</a>
        <a routerLink="/activities" routerLinkActive="active">◷ Activities</a>
        <a routerLink="/opportunities" routerLinkActive="active">◇ Opportunities</a>

        <button (click)="toggleTheme()" class="btn btn-outline-info btn-sm mt-4 w-100">
          {{ isLight ? '🌙 Dark Neon Mode' : '☀️ Light Mode' }}
        </button>

        <button (click)="logout()" class="btn btn-outline-danger btn-sm mt-2 w-100">
          ⎋ Logout
        </button>

        <div class="small text-secondary mt-auto pt-4">JAVA FULL STACK PROJECT</div>
      </aside>
      <main class="flex-grow-1"><router-outlet/></main>
    </div>
  `
})
export class AppComponent implements OnInit {
  private router = inject(Router);
  isLight = false;

  ngOnInit(): void {
    this.isLight = localStorage.getItem('crm_theme') === 'light';
    this.applyTheme();
  }

  toggleTheme(): void {
    this.isLight = !this.isLight;
    localStorage.setItem('crm_theme', this.isLight ? 'light' : 'dark');
    this.applyTheme();
  }

  private applyTheme(): void {
    if (this.isLight) {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('crm_token');
  }

  logout(): void {
    localStorage.removeItem('crm_token');
    this.router.navigate(['/login']);
  }
}
