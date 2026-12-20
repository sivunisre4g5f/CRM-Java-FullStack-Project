import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './api.service';
@Component({standalone:true,imports:[CommonModule],template:`
<section class="content">
 <div class="d-flex justify-content-between align-items-center mb-4"><div><h2 class="fw-bold mb-1">Dashboard</h2><p class="text-secondary mb-0">Overview of your customer and sales activity</p></div><span class="badge text-bg-light p-2">CRM Overview</span></div>
 <div *ngIf="error" class="alert alert-warning">{{error}}</div>
 <div class="row g-3">
  <div class="col-6 col-xl-4" *ngFor="let item of cards"><div class="card p-4 h-100"><div class="text-secondary">{{item.label}}</div><div class="stat-number">{{stats[item.key] ?? '—'}}</div></div></div>
 </div>
 <div class="card p-4 mt-4"><h5 class="fw-bold">Getting started</h5><p class="text-secondary mb-0">Add a company, create a contact, register a lead, schedule an activity and create an opportunity. Dashboard figures are loaded from the Spring Boot API.</p></div>
</section>`})
export class DashboardComponent implements OnInit {
 stats:any={};error='';
 cards=[{label:'Companies',key:'companies'},{label:'Contacts',key:'contacts'},{label:'Leads',key:'leads'},{label:'Activities',key:'activities'},{label:'Open Activities',key:'openActivities'},{label:'Opportunities',key:'opportunities'},{label:'Pipeline Value',key:'pipelineValue'}];
 constructor(private api:ApiService){}
 ngOnInit(){this.api.dashboard().subscribe({next:d=>this.stats=d,error:()=>this.error='Could not load dashboard. Check that the backend and MySQL are running.'})}
}
