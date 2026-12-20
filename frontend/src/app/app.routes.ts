import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { ResourceComponent } from './resource.component';
export const routes: Routes = [
 {path:'',component:DashboardComponent},
 {path:':resource',component:ResourceComponent},
 {path:'**',redirectTo:''}
];
