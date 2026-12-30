import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { ApiService } from './api.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styles: [`
    .dash-wrap {
      background: var(--app-bg);
      color: var(--text-main);
      min-height: 100vh;
    }
    .top-pill {
      background: var(--banner-bg);
      border-radius: 16px;
      color: #ffffff;
    }
    .neon-card {
      border-radius: 16px;
      transition: transform 0.2s ease, border-color 0.2s ease;
    }
    .neon-card:hover {
      transform: translateY(-2px);
      border-color: #3b82f6 !important;
    }
    .ring-gauge {
      width: 92px;
      height: 92px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
    }
    .ring-inner {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      background: var(--ring-inner-bg);
      color: var(--text-main);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .mini-ring {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
    }
    .mini-ring-inner {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: var(--ring-inner-bg);
      color: var(--text-main);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.68rem;
      font-weight: 700;
    }
    .glow-bar {
      height: 8px;
      border-radius: 999px;
      background: var(--ring-track);
      overflow: hidden;
    }
    .converter-box {
      background: var(--inner-box-bg);
      border: 1px solid var(--card-border);
      border-radius: 12px;
    }
  `],
  template: `
<section class="dash-wrap content p-3 p-md-4">

  <div class="top-pill p-3 px-4 mb-4 d-flex justify-content-between align-items-center flex-wrap gap-3 shadow-sm">
    <div>
      <div class="small text-uppercase fw-bold opacity-75">DASHBOARD / CRM ANALYTICS</div>
      <h4 class="fw-bold mb-0 text-white">Executive Pipeline &amp; Activity Monitor</h4>
    </div>
    <div class="d-flex flex-wrap gap-2">
      <a routerLink="/companies" class="btn btn-sm btn-light fw-semibold text-dark px-3">+ Company</a>
      <a routerLink="/leads" class="btn btn-sm btn-light fw-semibold text-dark px-3">+ Lead</a>
      <a routerLink="/opportunities" class="btn btn-sm btn-warning fw-bold text-dark px-3">+ Opportunity</a>
    </div>
  </div>

  <div *ngIf="error" class="alert alert-danger border-0 rounded-3">{{error}}</div>

  <div class="row g-3 mb-4">

    <div class="col-12 col-sm-6 col-xl-2">
      <a routerLink="/companies" class="text-decoration-none">
        <div class="neon-card p-3 text-center h-100">
          <div class="ring-gauge mb-2"
               [style.background]="'conic-gradient(#0284c7 ' + gaugeDeg(stats.companies, 20) + 'deg, var(--ring-track) 0deg)'">
            <div class="ring-inner">
              <span class="fs-5 fw-bold" style="color: #0284c7;">{{ stats.companies ?? 0 }}</span>
              <span style="font-size: 0.65rem;" class="text-secondary">TOTAL</span>
            </div>
          </div>
          <div class="fw-bold small text-uppercase" style="color: #0284c7;">Companies</div>
          <div style="font-size: 0.72rem;" class="text-secondary">{{ stats.contacts ?? 0 }} linked contacts</div>
        </div>
      </a>
    </div>

    <div class="col-12 col-sm-6 col-xl-2">
      <a routerLink="/leads" class="text-decoration-none">
        <div class="neon-card p-3 text-center h-100">
          <div class="ring-gauge mb-2"
               [style.background]="'conic-gradient(#db2777 ' + gaugeDeg(stats.leads, 20) + 'deg, var(--ring-track) 0deg)'">
            <div class="ring-inner">
              <span class="fs-5 fw-bold" style="color: #db2777;">{{ stats.leads ?? 0 }}</span>
              <span style="font-size: 0.65rem;" class="text-secondary">LEADS</span>
            </div>
          </div>
          <div class="fw-bold small text-uppercase" style="color: #db2777;">Sales Leads</div>
          <div style="font-size: 0.72rem;" class="text-secondary">Active funnel prospects</div>
        </div>
      </a>
    </div>

    <div class="col-12 col-sm-6 col-xl-2">
      <a routerLink="/opportunities" class="text-decoration-none">
        <div class="neon-card p-3 text-center h-100">
          <div class="ring-gauge mb-2"
               [style.background]="'conic-gradient(#7c3aed ' + gaugeDeg(stats.opportunities, 15) + 'deg, var(--ring-track) 0deg)'">
            <div class="ring-inner">
              <span class="fs-5 fw-bold" style="color: #7c3aed;">{{ stats.opportunities ?? 0 }}</span>
              <span style="font-size: 0.65rem;" class="text-secondary">DEALS</span>
            </div>
          </div>
          <div class="fw-bold small text-uppercase" style="color: #7c3aed;">Opportunities</div>
          <div style="font-size: 0.72rem;" class="text-secondary">{{ conversionRate() }}% lead conversion</div>
        </div>
      </a>
    </div>

    <div class="col-12 col-sm-6 col-xl-3">
      <a routerLink="/opportunities" class="text-decoration-none">
        <div class="neon-card p-3 h-100 d-flex flex-column justify-content-between">
          <div>
            <div class="small text-uppercase text-secondary fw-bold">Total Pipeline Value</div>
            <div class="fs-3 fw-bold mt-1" style="color: #059669;">
              ₹{{ (stats.pipelineValue ?? 0) | number }}
            </div>
          </div>
          <div>
            <div class="d-flex justify-content-between small text-secondary mb-1">
              <span>Revenue Target Progress</span>
              <span class="fw-bold" style="color: #059669;">{{ pipelineGoalPct() }}%</span>
            </div>
            <div class="glow-bar">
              <div class="h-100" style="background: linear-gradient(90deg, #059669, #0284c7);"
                   [style.width.%]="pipelineGoalPct()"></div>
            </div>
          </div>
        </div>
      </a>
    </div>

    <div class="col-12 col-xl-3">
      <div class="neon-card p-3 h-100 d-flex flex-column justify-content-between">
        <div class="small text-uppercase text-secondary fw-bold mb-2">Workspace Distribution</div>

        <div class="mb-2">
          <div class="d-flex justify-content-between" style="font-size: 0.75rem;">
            <span>Contacts ({{ stats.contacts ?? 0 }})</span>
            <span style="color: #0284c7;" class="fw-semibold">Active</span>
          </div>
          <div class="glow-bar">
            <div class="h-100" style="background: #0284c7;" [style.width.%]="barWidth(stats.contacts, 15)"></div>
          </div>
        </div>

        <div class="mb-2">
          <div class="d-flex justify-content-between" style="font-size: 0.75rem;">
            <span>Total Activities ({{ stats.activities ?? 0 }})</span>
            <span style="color: #eab308;" class="fw-semibold">Logged</span>
          </div>
          <div class="glow-bar">
            <div class="h-100" style="background: #eab308;" [style.width.%]="barWidth(stats.activities, 15)"></div>
          </div>
        </div>

        <div>
          <div class="d-flex justify-content-between" style="font-size: 0.75rem;">
            <span>Open Tasks ({{ stats.openActivities ?? 0 }})</span>
            <span style="color: #db2777;" class="fw-semibold">Pending</span>
          </div>
          <div class="glow-bar">
            <div class="h-100" style="background: #db2777;" [style.width.%]="barWidth(stats.openActivities, 15)"></div>
          </div>
        </div>
      </div>
    </div>

  </div>

  <div class="row g-3 mb-4">

    <div class="col-12 col-lg-7">
      <div class="row g-3 h-100">
        <div class="col-12 col-sm-6" *ngFor="let g of individualGraphs(); let idx = index">
          <a [routerLink]="g.route" class="text-decoration-none">
            <div class="neon-card p-3 h-100 d-flex flex-column justify-content-between">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <div>
                  <span class="small text-uppercase fw-bold" [style.color]="g.color">{{ g.label }}</span>
                  <div style="font-size: 0.72rem;" class="text-secondary">{{ g.sub }}</div>
                </div>
                <span class="fs-4 fw-bold" [style.color]="g.color">{{ g.count }}</span>
              </div>

              <svg viewBox="0 0 240 65" class="w-100 mt-1" style="height: 65px;">
                <defs>
                  <linearGradient [id]="'grad-' + idx" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" [attr.stop-color]="g.color" stop-opacity="0.38"/>
                    <stop offset="100%" [attr.stop-color]="g.color" stop-opacity="0.02"/>
                  </linearGradient>
                </defs>
                <line x1="0" y1="58" x2="240" y2="58" stroke="rgba(148,163,184,0.2)" />
                <path [attr.d]="g.areaPath" [attr.fill]="'url(#grad-' + idx + ')'" />
                <path [attr.d]="g.linePath" fill="none" [attr.stroke]="g.color" stroke-width="2.8" stroke-linecap="round" />
                <circle cx="228" [attr.cy]="g.endY" r="4.5" [attr.fill]="g.color" stroke="#ffffff" stroke-width="1.5" />
              </svg>
            </div>
          </a>
        </div>
                <div class="col-12 col-sm-6">
          <div class="neon-card p-3 h-100 d-flex flex-column justify-content-between">
            <div class="small text-uppercase fw-bold text-secondary">Live Conversion &amp; Health</div>
            <div class="d-flex justify-content-between text-center my-1 gap-1">
              <div>
                <div class="mini-ring" [style.background]="'conic-gradient(#0284c7 ' + (conversionRate()*3.6) + 'deg, var(--ring-track) 0deg)'">
                  <div class="mini-ring-inner" style="color: #0284c7;">{{ conversionRate() }}%</div>
                </div>
                <div style="font-size: 0.62rem;" class="text-secondary mt-1">Conv.</div>
              </div>
              <div>
                <div class="mini-ring" [style.background]="'conic-gradient(#db2777 ' + (activityCompletionRate()*3.6) + 'deg, var(--ring-track) 0deg)'">
                  <div class="mini-ring-inner" style="color: #db2777;">{{ activityCompletionRate() }}%</div>
                </div>
                <div style="font-size: 0.62rem;" class="text-secondary mt-1">Tasks</div>
              </div>
              <div>
                <div class="mini-ring" [style.background]="'conic-gradient(#7c3aed ' + (pipelineGoalPct()*3.6) + 'deg, var(--ring-track) 0deg)'">
                  <div class="mini-ring-inner" style="color: #7c3aed;">{{ pipelineGoalPct() }}%</div>
                </div>
                <div style="font-size: 0.62rem;" class="text-secondary mt-1">Goal</div>
              </div>
              <div>
                <div class="mini-ring" [style.background]="'conic-gradient(#eab308 ' + gaugeDeg(stats.activities, 10) + 'deg, var(--ring-track) 0deg)'">
                  <div class="mini-ring-inner" style="color: #eab308;">{{ stats.activities ?? 0 }}</div>
                </div>
                <div style="font-size: 0.62rem;" class="text-secondary mt-1">Tasks #</div>
              </div>
              <div>
                <div class="mini-ring" [style.background]="'conic-gradient(#059669 360deg, var(--ring-track) 0deg)'">
                  <div class="mini-ring-inner" style="color: #059669;">100%</div>
                </div>
                <div style="font-size: 0.62rem;" class="text-secondary mt-1">API</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="col-12 col-lg-5">
      <div class="neon-card p-4 h-100 d-flex flex-column justify-content-between">
        <div>
          <div class="d-flex justify-content-between align-items-start gap-2 mb-3">
            <div>
              <span class="badge bg-primary-subtle text-primary mb-1">🌐 EXTERNAL REST API</span>
              <h6 class="fw-bold text-uppercase mb-1">Global Pipeline Converter</h6>
              <small class="text-secondary">Converts INR Pipeline Value via Frankfurter API</small>
            </div>
            <select class="form-select form-select-sm w-auto fw-semibold" [(ngModel)]="selectedCurrency">
              <option value="INR">🇮🇳 INR (₹)</option>
              <option value="USD">🇺🇸 USD ($)</option>
              <option value="EUR">🇪🇺 EUR (€)</option>
              <option value="GBP">🇬🇧 GBP (£)</option>
            </select>
          </div>

          <div class="converter-box p-3 mt-3">
            <div style="font-size: 0.72rem;" class="text-uppercase text-primary fw-bold">Converted Pipeline Total</div>
            <div class="fs-2 fw-bold my-1">
              {{ convertedPipeline() | number:'1.2-2' }} {{ selectedCurrency }}
            </div>
            <div style="font-size: 0.78rem;" class="text-secondary">
              Base: <strong>₹{{ (stats.pipelineValue ?? 0) | number }}</strong> ·
              Rate: <code class="text-primary">1 INR = {{ rates[selectedCurrency] }} {{ selectedCurrency }}</code>
            </div>
          </div>
        </div>

        <div class="mt-3 pt-3 border-top border-secondary border-opacity-25 small text-secondary">
          Connected to Spring Boot MySQL API (<code>/api/dashboard</code>) &amp; Frankfurter Live Currency API.
        </div>
      </div>
    </div>

  </div>
</section>`
})
export class DashboardComponent implements OnInit {
  stats: any = {};
  error = '';
  selectedCurrency = 'INR';

  rates: any = {
    INR: 1,
    USD: 0.0118,
    EUR: 0.0112,
    GBP: 0.0094
  };

  constructor(private api: ApiService, private http: HttpClient) {}

  ngOnInit() {
    this.api.dashboard().subscribe({
      next: d => this.stats = d,
      error: () => this.error = 'Could not load dashboard. Check that the backend and MySQL are running.'
    });

    this.http.get<any>('https://frankfurter.dev').subscribe({
      next: res => {
        if (Array.isArray(res)) {
          for (const item of res) {
            if (item?.quote && item?.rate) {
              this.rates[item.quote] = item.rate;
            }
          }
        } else if (res?.rates) {
          this.rates = { INR: 1, ...res.rates };
        }
      },
      error: () => {}
    });
  }

  convertedPipeline(): number {
    const val = Number(this.stats?.pipelineValue || 0);
    const rate = Number(this.rates?.[this.selectedCurrency] || 1);
    return val * rate;
  }

  gaugeDeg(val: any, max: number): number {
    const pct = Math.min(1, Number(val || 0) / max);
    return Math.round(pct * 360);
  }

  barWidth(val: any, max: number): number {
    return Math.min(100, Math.round((Number(val || 0) / max) * 100));
  }

  pipelineGoalPct(): number {
    const val = Number(this.stats?.pipelineValue || 0);
    return Math.min(100, Math.round((val / 2000000) * 100));
  }

  conversionRate(): number {
    const leads = Number(this.stats?.leads || 0);
    const opps = Number(this.stats?.opportunities || 0);
    if (!leads) return 0;
    return Math.min(100, Math.round((opps / leads) * 100));
  }

  activityCompletionRate(): number {
    const total = Number(this.stats?.activities || 0);
    const open = Number(this.stats?.openActivities || 0);
    if (!total) return 0;
    return Math.max(0, Math.min(100, Math.round(((total - open) / total) * 100)));
  }

  individualGraphs() {
    const modules = [
      { label: 'Companies', sub: 'Registered accounts', count: Number(this.stats?.companies || 0), color: '#0284c7', route: '/companies', curve: new Array(0.3, 0.55, 0.45, 0.8, 1) },
      { label: 'Contacts', sub: 'Decision makers', count: Number(this.stats?.contacts || 0), color: '#6366f1', route: '/contacts', curve: new Array(0.25, 0.4, 0.7, 0.65, 1) },
      { label: 'Leads', sub: 'Sales funnel prospects', count: Number(this.stats?.leads || 0), color: '#db2777', route: '/leads', curve: new Array(0.4, 0.35, 0.65, 0.85, 1) },
      { label: 'Activities', sub: 'Calls, emails & tasks', count: Number(this.stats?.activities || 0), color: '#eab308', route: '/activities', curve: new Array(0.2, 0.6, 0.5, 0.9, 1) },
      { label: 'Opportunities', sub: 'Active revenue deals', count: Number(this.stats?.opportunities || 0), color: '#10b981', route: '/opportunities', curve: new Array(0.3, 0.5, 0.75, 0.85, 1) }
    ];

    const maxCount = Math.max(1, ...modules.map(m => m.count));

    return modules.map(m => {
      const ratio = m.count / maxCount;
      const peakHeight = Math.max(10, Math.round(ratio * 42));
      const xs = new Array(10, 65, 120, 175, 228);
      const ys = m.curve.map(factor => Math.round(54 - peakHeight * factor));

      let linePath = `M ${xs[0]},${ys[0]}`;
      for (let i = 0; i < xs.length - 1; i++) {
        const midX = (xs[i] + xs[i + 1]) / 2;
        linePath += ` C ${midX},${ys[i]} ${midX},${ys[i + 1]} ${xs[i + 1]},${ys[i + 1]}`;
      }
      const areaPath = `${linePath} L 228,58 L 10,58 Z`;

      return { ...m, linePath, areaPath, endY: ys[ys.length - 1] };
    });
  }
}

