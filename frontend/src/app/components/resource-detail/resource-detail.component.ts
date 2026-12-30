import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../api.service';

@Component({
  selector: 'resource-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="content p-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2 class="fw-bold text-capitalize mb-0">{{ resource }} Details (#{{ id }})</h2>
        <a [routerLink]="['/', resource]" class="btn btn-outline-secondary">
          ← Back to {{ resource }}
        </a>
      </div>

      <div *ngIf="error" class="alert alert-danger">{{ error }}</div>

      <div *ngIf="record" class="card p-4">
        <table class="table table-bordered mb-0">
          <tbody>
            <tr *ngFor="let item of entries()">
              <th class="text-capitalize bg-light" style="width: 30%;">{{ item.key }}</th>
              <td>{{ item.value }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `
})
export class ResourceDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(ApiService);

  resource = '';
  id = '';
  record: any = null;
  error = '';

  ngOnInit(): void {
    this.resource = this.route.snapshot.paramMap.get('resource') || '';
    this.id = this.route.snapshot.paramMap.get('id') || '';

    this.api.get(this.resource, Number(this.id)).subscribe({
      next: (res: any) => this.record = res,
      error: () => this.error = 'Could not load record details.'
    });
  }

  entries(): { key: string; value: string }[] {
    if (!this.record) return [];
    return Object.entries(this.record).map(([key, val]: [string, any]) => ({
      key,
      value: val && typeof val === 'object'
        ? (val.name || val.title || (val.firstName ? `${val.firstName} ${val.lastName || ''}` : JSON.stringify(val)))
        : (val ?? '—').toString()
    }));
  }
}
