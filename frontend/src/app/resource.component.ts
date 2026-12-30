import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from './api.service';

type Field = {
  key: string;
  label: string;
  type?: string;
  required?: boolean;
  relation?: string;
  options?: string[];
  pattern?: string;
  patternMsg?: string;
  min?: number;
  max?: number;
};

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styles: [`
    .summary-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 14px;
      padding: 16px 20px;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
    }
    .avatar-circle {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.8rem;
      color: #ffffff;
      flex-shrink: 0;
    }
    .pill-badge {
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.03em;
      display: inline-block;
    }
    .pill-active { background: #dcfce7; color: #15803d; }
    .pill-warn { background: #fef3c7; color: #b45309; }
    .pill-hot { background: #fee2e2; color: #b91c1c; }
    .pill-neutral { background: #f1f5f9; color: #475569; }
  `],
  template: `
<section class="content p-3 p-md-4">

  <!-- Top Header + Buttons -->
  <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
    <div>
      <h2 class="fw-bold mb-1 text-dark">{{title}}</h2>
      <p class="text-secondary small mb-0">
        Create, view, update and manage {{title.toLowerCase()}} across your CRM pipeline.
      </p>
    </div>
    <div class="d-flex gap-2">
      <button class="btn btn-outline-secondary btn-sm px-3 fw-semibold" (click)="exportCsv()">
        ⬇ Export CSV
      </button>
      <button class="btn btn-success btn-sm px-3 fw-semibold" (click)="newRecord()">
        + Add {{singular}}
      </button>
    </div>
  </div>

  <!-- 4 Summary KPI Cards (Matches Reference Design) -->
  <div class="row g-3 mb-4">
    <div class="col-6 col-xl-3" *ngFor="let s of summaryCards()">
      <div class="summary-card h-100">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <span class="text-uppercase fw-bold text-secondary" style="font-size: 0.7rem;">{{s.label}}</span>
          <span [style.color]="s.color">{{s.icon}}</span>
        </div>
        <div class="fs-4 fw-bold text-dark">{{s.value}}</div>
        <div class="text-muted" style="font-size: 0.72rem;">{{s.sub}}</div>
      </div>
    </div>
  </div>

  <div *ngIf="message" class="alert rounded-3"
    [class.alert-success]="!isError"
    [class.alert-danger]="isError">
    {{message}}
  </div>

  <!-- Add / Edit Form Card -->
  <div *ngIf="showForm" class="card border-0 shadow-sm rounded-4 p-4 mb-4">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h5 class="fw-bold mb-0">{{editingId ? 'Edit' : 'New'}} {{singular}}</h5>
      <button class="btn btn-sm btn-outline-secondary" (click)="showForm=false">Close</button>
    </div>

    <form #crudForm="ngForm" (ngSubmit)="save(crudForm)" novalidate class="row g-3">
      <div class="col-md-6" *ngFor="let f of fields">
        <label class="form-label fw-semibold small">
          {{f.label}} <span *ngIf="f.required" class="text-danger">*</span>
        </label>

        <select *ngIf="f.relation"
          class="form-select"
          [(ngModel)]="form[f.key]"
          [name]="f.key"
          [required]="f.required ?? false"
          [class.is-invalid]="crudForm.controls[f.key]?.invalid && (crudForm.controls[f.key]?.touched || crudForm.submitted)">
          <option [ngValue]="null">Select {{f.label}}</option>
          <option *ngFor="let option of related[f.relation]" [ngValue]="option.id">
            {{option.name || option.title || (option.firstName + ' ' + (option.lastName || ''))}}
          </option>
        </select>

        <select *ngIf="f.options"
          class="form-select"
          [(ngModel)]="form[f.key]"
          [name]="f.key"
          [required]="f.required ?? false"
          [class.is-invalid]="crudForm.controls[f.key]?.invalid && (crudForm.controls[f.key]?.touched || crudForm.submitted)">
          <option [ngValue]="null">Select {{f.label}} (Default applied if blank)</option>
          <option *ngFor="let opt of f.options" [value]="opt">{{opt}}</option>
        </select>

        <textarea *ngIf="f.type==='textarea'"
          class="form-control"
          [(ngModel)]="form[f.key]"
          [name]="f.key"
          [required]="f.required ?? false"
          [class.is-invalid]="crudForm.controls[f.key]?.invalid && (crudForm.controls[f.key]?.touched || crudForm.submitted)">
        </textarea>

        <input *ngIf="!f.relation && !f.options && f.type!=='textarea'"
          class="form-control"
          [type]="f.type || 'text'"
          [(ngModel)]="form[f.key]"
          [name]="f.key"
          [required]="f.required ?? false"
          [email]="f.type === 'email'"
          [pattern]="f.pattern || ''"
          [min]="f.min ?? null"
          [max]="f.max ?? null"
          [class.is-invalid]="crudForm.controls[f.key]?.invalid && (crudForm.controls[f.key]?.touched || crudForm.submitted)">

        <div *ngIf="crudForm.controls[f.key]?.invalid && (crudForm.controls[f.key]?.touched || crudForm.submitted)"
             class="text-danger small mt-1">
          <span *ngIf="crudForm.controls[f.key]?.errors?.['required']">{{f.label}} is required.</span>
          <span *ngIf="crudForm.controls[f.key]?.errors?.['email']">Please enter a valid email address.</span>
          <span *ngIf="crudForm.controls[f.key]?.errors?.['pattern']">{{f.patternMsg || 'Invalid format.'}}</span>
          <span *ngIf="crudForm.controls[f.key]?.errors?.['min']">Minimum allowed value is {{f.min}}.</span>
          <span *ngIf="crudForm.controls[f.key]?.errors?.['max']">Maximum allowed value is {{f.max}}.</span>
        </div>
      </div>

      <div class="col-12 pt-2">
        <button class="btn btn-success me-2 px-4" type="submit">
          {{editingId ? 'Update' : 'Save'}} {{singular}}
        </button>
        <button class="btn btn-light" type="button" (click)="reset()">Cancel</button>
      </div>
    </form>
  </div>

  <!-- Search + Polished Table Card -->
  <div class="card border-0 shadow-sm rounded-4 p-3 p-md-4">
    <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
      <div class="input-group" style="max-width: 360px;">
        <span class="input-group-text bg-light border-end-0">🔍</span>
        <input class="form-control border-start-0 bg-light"
          placeholder="Search {{title.toLowerCase()}}..."
          [(ngModel)]="search">
      </div>
      <span class="text-secondary small">Showing {{filteredRows().length}} of {{rows.length}} records</span>
    </div>

    <div class="table-responsive">
      <table class="table table-hover align-middle mb-0">
        <thead class="table-light">
          <tr>
            <th *ngFor="let f of fields" class="small text-uppercase text-secondary">{{f.label}}</th>
            <th class="small text-uppercase text-secondary text-end">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr *ngFor="let row of filteredRows(); let i = index">
            <td *ngFor="let f of fields; let colIdx = index">
              <!-- First Column: Colored Avatar + Bold Name -->
              <ng-container *ngIf="colIdx === 0; else otherCols">
                <div class="d-flex align-items-center gap-2">
                  <span class="avatar-circle" [style.background]="avatarColor(i)">
                    {{ initials(display(row, f)) }}
                  </span>
                  <span class="fw-semibold text-dark">{{display(row, f)}}</span>
                </div>
              </ng-container>

              <!-- Status / Rating / Stage Pill Badges -->
              <ng-template #otherCols>
                <ng-container *ngIf="isBadgeField(f.key); else plainText">
                  <span class="pill-badge" [ngClass]="badgeClass(display(row, f))">
                    {{display(row, f)}}
                  </span>
                </ng-container>
                <ng-template #plainText>
                  <span class="text-secondary">{{display(row, f)}}</span>
                </ng-template>
              </ng-template>
            </td>

            <td class="text-nowrap text-end">
              <a class="btn btn-sm btn-light border me-1" [routerLink]="['/', resource, row.id]" title="View">
                View
              </a>
              <button class="btn btn-sm btn-outline-primary me-1" (click)="edit(row)">
                Edit
              </button>
              <button class="btn btn-sm btn-outline-danger" (click)="remove(row.id)">
                Delete
              </button>
            </td>
          </tr>

          <tr *ngIf="filteredRows().length===0">
            <td [attr.colspan]="fields.length+1" class="text-center text-secondary py-5">
              No records found. Click <strong>+ Add {{singular}}</strong> above to create one.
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

  private colors = ['#2563eb', '#7c3aed', '#059669', '#d97706', '#db2777', '#0891b2'];

  constructor(private route: ActivatedRoute, private api: ApiService) {}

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
          {key:'phone',label:'Phone',pattern:'^([0-9]{10}|[0-9]{3,4}-[0-9]{3,4}-[0-9]{4})$',patternMsg:'Enter a 10-digit number or format like 1800-102-1100.'},
          {key:'email',label:'Email',type:'email'},
          {key:'city',label:'City'},
          {key:'status',label:'Status',options:['ACTIVE','PROSPECT','NEW','INACTIVE']}
        ]
      },
      contacts: {
        title: 'Contacts',
        singular: 'Contact',
        fields: [
          {key:'firstName',label:'First Name',required:true},
          {key:'lastName',label:'Last Name'},
          {key:'email',label:'Email',type:'email',required:true},
          {key:'phone',label:'Phone',pattern:'^([0-9]{10}|[0-9]{3,4}-[0-9]{3,4}-[0-9]{4})$',patternMsg:'Enter a 10-digit number or format like 1800-102-1100.'},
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
          {key:'status',label:'Status',options:['NEW','CONTACTED','QUALIFIED','LOST']},
          {key:'rating',label:'Rating',options:['HOT','WARM','COLD']},
          {key:'notes',label:'Notes',type:'textarea'},
          {key:'company',label:'Company',relation:'companies',required:true},
          {key:'contact',label:'Contact (optional)',relation:'contacts'}
        ]
      },
      activities: {
        title: 'Activities',
        singular: 'Activity',
        fields: [
          {key:'type',label:'Type',required:true,options:['CALL','MEETING','EMAIL','TASK']},
          {key:'subject',label:'Subject',required:true},
          {key:'dueDate',label:'Due Date',type:'date'},
          {key:'completed',label:'Completed',options:['false','true']},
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
          {key:'amount',label:'Amount',type:'number',min:0},
          {key:'stage',label:'Stage',options:['PROSPECTING','PROPOSAL','NEGOTIATION','CLOSED_WON','CLOSED_LOST']},
          {key:'probability',label:'Probability (%)',type:'number',min:0,max:100},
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

  summaryCards() {
    const total = this.rows.length;
    if (this.resource === 'companies') {
      const active = this.rows.filter(r => r.status === 'ACTIVE').length;
      const cities = new Set(this.rows.map(r => r.city).filter(Boolean)).size;
      const topInd = this.rows[0]?.industry || 'Technology';
      return [
        { label: 'Total Companies', value: total, sub: 'Registered accounts', icon: '▣', color: '#2563eb' },
        { label: 'Active Accounts', value: active, sub: 'Currently active', icon: '●', color: '#16a34a' },
        { label: 'Cities Covered', value: cities, sub: 'Regional presence', icon: '⌖', color: '#7c3aed' },
        { label: 'Top Industry', value: topInd, sub: 'Primary sector', icon: '★', color: '#d97706' }
      ];
    }
    if (this.resource === 'leads') {
      const hot = this.rows.filter(r => r.rating === 'HOT').length;
      const qualified = this.rows.filter(r => r.status === 'QUALIFIED').length;
      const warm = this.rows.filter(r => r.rating === 'WARM').length;
      return [
        { label: 'Total Leads', value: total, sub: 'In sales funnel', icon: '◎', color: '#2563eb' },
        { label: 'Hot Leads', value: hot, sub: 'High priority', icon: '🔥', color: '#dc2626' },
        { label: 'Qualified', value: qualified, sub: 'Ready for deal', icon: '✓', color: '#16a34a' },
        { label: 'Warm Leads', value: warm, sub: 'Active follow-up', icon: '☀', color: '#d97706' }
      ];
    }
    if (this.resource === 'opportunities') {
      const sum = this.rows.reduce((acc, r) => acc + Number(r.amount || 0), 0);
      const won = this.rows.filter(r => r.stage === 'CLOSED_WON').length;
      const avgProb = total ? Math.round(this.rows.reduce((a, r) => a + Number(r.probability || 0), 0) / total) : 0;
      return [
        { label: 'Total Deals', value: total, sub: 'Active opportunities', icon: '◇', color: '#2563eb' },
        { label: 'Pipeline Value', value: '₹' + sum.toLocaleString(), sub: 'Combined deal size', icon: '₹', color: '#16a34a' },
        { label: 'Avg Win Prob.', value: avgProb + '%', sub: 'Forecast confidence', icon: '◈', color: '#7c3aed' },
        { label: 'Closed Won', value: won, sub: 'Converted deals', icon: '★', color: '#d97706' }
      ];
    }
    return [
      { label: 'Total ' + this.title, value: total, sub: 'Database records', icon: '▣', color: '#2563eb' },
      { label: 'Filtered View', value: this.filteredRows().length, sub: 'Matching search', icon: '🔍', color: '#0891b2' },
      { label: 'Linked Companies', value: (this.related['companies'] || []).length, sub: 'Available accounts', icon: '♙', color: '#7c3aed' },
      { label: 'Active Leads', value: (this.related['leads'] || []).length, sub: 'Connected leads', icon: '◎', color: '#16a34a' }
    ];
  }

  avatarColor(index: number): string {
    return this.colors[index % this.colors.length];
  }

  initials(text: string): string {
    if (!text || text === '—') return '?';
    return text.split(' ').slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('');
  }

  isBadgeField(key: string): boolean {
    return ['status', 'rating', 'stage', 'type', 'completed'].includes(key);
  }

  badgeClass(val: string): string {
    const v = (val || '').toUpperCase();
    if (['ACTIVE', 'QUALIFIED', 'CLOSED_WON', 'TRUE'].includes(v)) return 'pill-active';
    if (['HOT', 'LOST', 'CLOSED_LOST', 'INACTIVE'].includes(v)) return 'pill-hot';
    if (['WARM', 'PROSPECT', 'CONTACTED', 'PROPOSAL', 'NEGOTIATION'].includes(v)) return 'pill-warn';
    return 'pill-neutral';
  }

  load() {
    this.api.list(this.resource).subscribe({
      next: r => this.rows = r,
      error: () => this.notify('Could not load records. Check backend connection.', true)
    });

    this.api.list('companies').subscribe({ next: r => this.related['companies'] = r, error: () => {} });
    this.api.list('contacts').subscribe({ next: r => this.related['contacts'] = r, error: () => {} });
    this.api.list('leads').subscribe({ next: r => this.related['leads'] = r, error: () => {} });
  }

  newRecord() {
    this.reset();
    this.showForm = true;
  }

  reset() {
    this.form = { status: null, rating: null, stage: null, completed: null };
    this.editingId = null;
  }

  edit(row: any) {
    this.form = {...row};
    for (const f of this.fields) {
      if (f.relation) {
        this.form[f.key] = row[f.key]?.id ?? null;
      }
    }
    if (this.resource === 'activities' && typeof this.form.completed === 'boolean') {
      this.form.completed = String(this.form.completed);
    }
    this.editingId = row.id;
    this.showForm = true;
  }

  save(crudForm: NgForm) {
    if (crudForm.invalid) {
      crudForm.form.markAllAsTouched();
      this.notify('Please fix the highlighted validation errors before saving.', true);
      return;
    }

    const payload: any = {...this.form};

    if (this.resource === 'companies' && !payload.status) payload.status = 'NEW';
    if (this.resource === 'leads') {
      if (!payload.status) payload.status = 'NEW';
      if (!payload.rating) payload.rating = 'WARM';
    }
    if (this.resource === 'opportunities') {
      if (!payload.stage) payload.stage = 'PROSPECTING';
      if (payload.probability === null || payload.probability === undefined || payload.probability === '') payload.probability = 10;
      if (payload.amount === null || payload.amount === undefined || payload.amount === '') payload.amount = 0;
    }

    for (const f of this.fields) {
      if (f.relation) {
        const id = payload[f.key];
        payload[f.key] = id ? {id: Number(id)} : null;
      }
    }

    if (this.resource === 'activities') {
      payload.completed = String(payload.completed).toLowerCase() === 'true';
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
      error: (e) => this.notify(e.error?.message || 'Save failed. Check required fields and linked records.', true)
    });
  }

  remove(id: number) {
    if (!confirm('Delete this record? This may be blocked if other records depend on it.')) return;
    this.api.remove(this.resource, id).subscribe({
      next: () => {
        this.notify('Record deleted.', false);
        this.load();
      },
      error: e => this.notify(e.error?.message || 'Delete failed because this record may be referenced.', true)
    });
  }

    exportCsv() {
    const data = this.filteredRows();
    if (!data.length) {
      this.notify('No records available to export.', true);
      return;
    }

    const headers = this.fields.map(f => f.label).join(',');
    const lines = data.map(row =>
      this.fields.map(f => `"${this.display(row, f).replace(/"/g, '""')}"`).join(',')
    );

    const blob = new Blob([[headers, ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${this.resource}-report.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  filteredRows() {
    const q = this.search.toLowerCase();
    return this.rows.filter(r => JSON.stringify(r).toLowerCase().includes(q));
  }

  display(row: any, f: Field) {
    const v = row[f.key];
    if (f.relation) {
      return v?.name || v?.title || (v?.firstName ? `${v.firstName} ${v.lastName || ''}` : '—');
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


