import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './dashboard.component';
import { ResourceComponent } from './resource.component';
import { ResourceDetailComponent } from './components/resource-detail/resource-detail.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: ':resource', component: ResourceComponent },
      { path: ':resource/:id', component: ResourceDetailComponent }
    ]
  },
  { path: '**', component: NotFoundComponent }
];
