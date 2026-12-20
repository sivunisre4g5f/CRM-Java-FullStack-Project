import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
@Component({selector:'app-root',standalone:true,imports:[RouterOutlet,RouterLink,RouterLinkActive],template:`
<div class="d-flex flex-column flex-md-row">
 <aside class="sidebar p-3 flex-shrink-0">
  <div class="brand fs-4 mb-4">◈ CRM WORKSPACE</div>
  <div class="small text-uppercase text-secondary mb-2">Workspace</div>
  <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">▦ Dashboard</a>
  <a routerLink="/companies" routerLinkActive="active">▣ Companies</a>
  <a routerLink="/contacts" routerLinkActive="active">♙ Contacts</a>
  <a routerLink="/leads" routerLinkActive="active">◎ Leads</a>
  <a routerLink="/activities" routerLinkActive="active">◷ Activities</a>
  <a routerLink="/opportunities" routerLinkActive="active">◇ Opportunities</a>
  <div class="small text-secondary mt-5">JAVA FULL STACK PROJECT</div>
 </aside>
 <main class="flex-grow-1"><router-outlet/></main>
</div>`})
export class AppComponent {}
