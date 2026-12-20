
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from './api.service';

type Field = {
  key: string;
  label: string;
  type?: string;
  required?: boolean;
  relation?: string;
};

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<section class="content">
  <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
    <div>
      <h2 class="fw-bold mb-1">{{title}}</h2>
      <p class="text-secondary mb-0">
        Create, view, update and manage {{title.toLowerCase()}}.
      </p>
    </div>
    <button class="btn btn-primary" (click)="newRecord()">
      + Add {{singular}}
    </button>
  </div>

  <div *ngIf="message" class="alert"
    [class.alert-success]="!isError"
    [class.alert-danger]="isError">
    {{message}}
  </div>

  <div class="card p-3 mb-3">
    <input class="form-control"
      placeholder="Search records..."
      [(ngModel)]="search">
  </div>

  <div class="card p-3 mb-4">
    <div class="d-flex justify-content-between mb-3">
      <h5 class="fw-bold mb-0">
        {{editingId ? 'Edit' : 'New'}} {{singular}}
      </h5>
      <button class="btn btn-sm btn-outline-secondary"
        (click)="showForm=false"
        *ngIf="showForm">
        Close
      </button>
    </div>

    <form *ngIf="showForm" (ngSubmit)="save()" class="row g-3">

      <div class="col-md-6" *ngFor="let f of fields">
        <label class="form-label">{{f.label}}</label>

        <select *ngIf="f.relation"
          class="form-select"
          [(ngModel)]="form[f.key]"
          [name]="f.key"
          [required]="f.required ?? false">

          <option [ngValue]="null">
            Select {{f.label}}
          </option>

          <option *ngFor="let option of related[f.relation]"
            [ngValue]="option.id">
            {{option.name || option.title ||
              (option.firstName + ' ' + (option.lastName || ''))}}
          </option>
        </select>

        <textarea *ngIf="f.type==='textarea'"
          class="form-control"
          [(ngModel)]="form[f.key]"
          [name]="f.key"
          [required]="f.required ?? false">
        </textarea>

        <input *ngIf="!f.relation && f.type!=='textarea'"
          class="form-control"
          [type]="f.type || 'text'"
          [(ngModel)]="form[f.key]"
          [name]="f.key"
          [required]="f.required ?? false">
      </div>

      <div class="col-12">
        <button class="btn btn-primary me-2" type="submit">
          {{editingId ? 'Update' : 'Save'}} {{singular}}
        </button>

        <button class="btn btn-light" type="button" (click)="reset()">
          Cancel
        </button>
      </div>
    </form>

    <div *ngIf="!showForm" class="text-secondary small">
      Select "Add {{singular}}" to create a record,
      or choose Edit in the table.
    </div>
  </div>

  <div class="card p-3">
    <div class="table-responsive">
      <table class="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th *ngFor="let f of fields">{{f.label}}</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr *ngFor="let row of filteredRows()">
            <td *ngFor="let f of fields">
              {{display(row,f)}}
            </td>

            <td class="text-nowrap">
              <button class="btn btn-sm btn-outline-primary me-2"
                (click)="edit(row)">
                Edit
              </button>

              <button class="btn btn-sm btn-outline-danger"
                (click)="remove(row.id)">
                Delete
              </button>
            </td>
          </tr>

          <tr *ngIf="filteredRows().length===0">
            <td [attr.colspan]="fields.length+1"
              class="text-center text-secondary py-4">
              No records found.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</section>
`
})
export class ResourceComponent implements OnInit {

  resource = '';
  title = '';
  singular = '';

  fields: Field[] = [];
  rows: any[] = [];
  related: any = {};
  form: any = {};

  editingId: number | null = null;

  showForm = false;
  search = '';
  message = '';
  isError = false;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(p => {
      this.resource = p.get('resource') || '';
      this.configure();
      this.load();
    });
  }

  configure() {
    const configs: any = {

      companies: {
        title: 'Companies',
        singular: 'Company',
        fields: [
          {key:'name',label:'Company Name',required:true},
          {key:'industry',label:'Industry'},
          {key:'website',label:'Website'},
          {key:'phone',label:'Phone'},
          {key:'email',label:'Email',type:'email'},
          {key:'city',label:'City'},
          {key:'status',label:'Status'}
        ]
      },

      contacts: {
        title: 'Contacts',
        singular: 'Contact',
        fields: [
          {key:'firstName',label:'First Name',required:true},
          {key:'lastName',label:'Last Name'},
          {key:'email',label:'Email',type:'email'},
          {key:'phone',label:'Phone'},
          {key:'designation',label:'Designation'},
          {key:'company',label:'Company',relation:'companies',required:true}
        ]
      },

      leads: {
        title: 'Leads',
        singular: 'Lead',
        fields: [
          {key:'title',label:'Lead Title',required:true},
          {key:'source',label:'Source'},
          {key:'status',label:'Status'},
          {key:'rating',label:'Rating'},
          {key:'notes',label:'Notes',type:'textarea'},
          {key:'company',label:'Company',relation:'companies',required:true},
          {key:'contact',label:'Contact (optional)',relation:'contacts'}
        ]
      },

      activities: {
        title: 'Activities',
        singular: 'Activity',
        fields: [
          {key:'type',label:'Type (CALL/MEETING/EMAIL/TASK)',required:true},
          {key:'subject',label:'Subject',required:true},
          {key:'dueDate',label:'Due Date',type:'date'},
          {key:'completed',label:'Completed',type:'text'},
          {key:'outcome',label:'Outcome'},
          {key:'notes',label:'Notes',type:'textarea'},
          {key:'lead',label:'Lead',relation:'leads',required:true}
        ]
      },

      opportunities: {
        title: 'Opportunities',
        singular: 'Opportunity',
        fields: [
          {key:'name',label:'Opportunity Name',required:true},
          {key:'amount',label:'Amount',type:'number'},
          {key:'stage',label:'Stage'},
          {key:'probability',label:'Probability (%)',type:'number'},
          {key:'expectedCloseDate',label:'Expected Close Date',type:'date'},
          {key:'lead',label:'Lead',relation:'leads',required:true}
        ]
      }
    };

    const c = configs[this.resource];

    if (!c) {
      this.title = 'Unknown resource';
      this.fields = [];
      return;
    }

    this.title = c.title;
    this.singular = c.singular;
    this.fields = c.fields;
    this.reset();
  }

  load() {
    this.api.list(this.resource).subscribe({
      next: r => this.rows = r,
      error: () => this.notify(
        'Could not load records. Check backend connection.', true
      )
    });

    this.api.list('companies').subscribe({
      next: r => this.related['companies'] = r,
      error: () => {}
    });

    this.api.list('contacts').subscribe({
      next: r => this.related['contacts'] = r,
      error: () => {}
    });

    this.api.list('leads').subscribe({
      next: r => this.related['leads'] = r,
      error: () => {}
    });
  }

  newRecord() {
    this.reset();
    this.showForm = true;
  }

  reset() {
    this.form = {
      status: 'NEW',
      rating: 'WARM',
      stage: 'PROSPECTING',
      probability: 10,
      amount: 0,
      completed: false
    };

    this.editingId = null;
  }

  edit(row: any) {
    this.form = {...row};

    for (const f of this.fields) {
      if (f.relation) {
        this.form[f.key] = row[f.key]?.id ?? null;
      }
    }

    this.editingId = row.id;
    this.showForm = true;
  }

  save() {
    const payload: any = {...this.form};

    for (const f of this.fields) {
      if (f.relation) {
        const id = payload[f.key];
        payload[f.key] = id ? {id: Number(id)} : null;
      }
    }

    if (
      this.resource === 'activities' &&
      typeof payload.completed === 'string'
    ) {
      payload.completed =
        payload.completed.toLowerCase() === 'true';
    }

    const request = this.editingId
      ? this.api.update(this.resource, this.editingId, payload)
      : this.api.create(this.resource, payload);

    request.subscribe({
      next: () => {
        this.notify(this.singular + ' saved successfully.', false);
        this.showForm = false;
        this.reset();
        this.load();
      },
      error: (e) => this.notify(
        e.error?.message ||
        'Save failed. Check required fields and linked records.',
        true
      )
    });
  }

  remove(id: number) {
    if (!confirm(
      'Delete this record? This may be blocked if other records depend on it.'
    )) return;

    this.api.remove(this.resource, id).subscribe({
      next: () => {
        this.notify('Record deleted.', false);
        this.load();
      },
      error: e => this.notify(
        e.error?.message ||
        'Delete failed because this record may be referenced.',
        true
      )
    });
  }

  filteredRows() {
    const q = this.search.toLowerCase();

    return this.rows.filter(r =>
      JSON.stringify(r).toLowerCase().includes(q)
    );
  }

  display(row: any, f: Field) {
    const v = row[f.key];

    if (f.relation) {
      return v?.name ||
        v?.title ||
        (v?.firstName
          ? `${v.firstName} ${v.lastName || ''}`
          : '—');
    }

    if (v === null || v === undefined || v === '') {
      return '—';
    }

    if (typeof v === 'object') {
      return JSON.stringify(v);
    }

    return String(v);
  }

  notify(m: string, error: boolean) {
    this.message = m;
    this.isError = error;

    setTimeout(() => {
      this.message = '';
    }, 5000);
  }
}
