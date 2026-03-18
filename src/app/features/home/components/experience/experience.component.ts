import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Experience } from '../../../../core/models/cv.model';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experiencia" class="section">
      <div class="container">
        <h2 class="section-title">Professional <span class="gradient-text">Experience</span></h2>

        <div class="timeline">
          <div class="timeline-connector"></div>

          <div class="timeline-item" *ngFor="let job of experience(); let i = index">
            <div class="timeline-dot">
              <div class="dot-inner"></div>
            </div>

            <div class="holo-card timeline-card">
              <div class="card-top-row">
                <div class="period-badge">
                  <span class="material-icons-outlined">calendar_today</span>
                  {{ job.period }}
                </div>
                <div class="duration-badge">{{ getDuration(job.period) }}</div>
              </div>

              <h3 class="role-title">{{ job.role }}</h3>

              <div class="company-name">
                <span class="material-icons-outlined">business</span>
                {{ job.company }}
              </div>

              <ul class="achievements-list">
                <li *ngFor="let achievement of job.achievements">
                  <span class="check-icon">
                    <span class="material-icons-outlined">check_circle</span>
                  </span>
                  <span class="achievement-text">{{ achievement }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .timeline {
        position: relative;
        margin-top: 3rem;
        padding-left: 3rem;
      }

      .timeline-connector {
        position: absolute;
        left: 23px;
        top: 0;
        bottom: 0;
        width: 2px;
        background: linear-gradient(to bottom, var(--tech-cyan), var(--tech-magenta), transparent);
        opacity: 0.5;
      }

      .timeline-item {
        position: relative;
        margin-bottom: 3rem;
      }

      .timeline-item:last-child {
        margin-bottom: 0;
      }

      .timeline-dot {
        position: absolute;
        left: -38px;
        top: 1.5rem;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: var(--bg-primary);
        border: 2px solid var(--tech-cyan);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2;
        box-shadow: 0 0 18px rgba(0, 240, 255, 0.6);
      }

      .dot-inner {
        width: 6px;
        height: 6px;
        background: var(--tech-cyan);
        border-radius: 50%;
        animation: pulse 2s ease-in-out infinite;
      }

      @keyframes pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.5; transform: scale(0.85); }
      }

      .timeline-card {
        padding: 2rem;
      }

      .card-top-row {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex-wrap: wrap;
        margin-bottom: 1.25rem;
      }

      .period-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.4rem 0.9rem;
        background: rgba(0, 240, 255, 0.1);
        border: 1px solid rgba(0, 240, 255, 0.3);
        border-radius: 6px;
        font-family: var(--font-mono);
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--tech-cyan);
      }

      .period-badge .material-icons-outlined {
        font-size: 15px;
      }

      .duration-badge {
        display: inline-flex;
        padding: 0.25rem 0.75rem;
        background: rgba(183, 68, 255, 0.1);
        border: 1px solid rgba(183, 68, 255, 0.3);
        border-radius: 6px;
        font-family: var(--font-mono);
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--tech-purple);
        letter-spacing: 0.05em;
      }

      .role-title {
        font-size: 1.6rem;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 0.6rem;
        line-height: 1.25;
      }

      .company-name {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--text-secondary);
        font-size: 1rem;
        font-weight: 500;
        margin-bottom: 1.5rem;
      }

      .company-name .material-icons-outlined {
        font-size: 18px;
        color: var(--tech-magenta);
      }

      .achievements-list {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
      }

      .achievements-list li {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        color: var(--text-secondary);
        line-height: 1.6;
        font-size: 0.95rem;
      }

      .check-icon {
        color: var(--tech-green);
        flex-shrink: 0;
        margin-top: 0.1rem;
      }

      .check-icon .material-icons-outlined {
        font-size: 18px;
      }

      .achievement-text {
        flex: 1;
      }

      @media (max-width: 768px) {
        .timeline {
          padding-left: 2rem;
        }
        .timeline-dot {
          left: -28px;
        }
        .timeline-connector {
          left: 18px;
        }
        .role-title {
          font-size: 1.3rem;
        }
      }
    `,
  ],
})
export class ExperienceComponent {
  experience = input.required<Experience[]>();

  getDuration(period: string): string {
    const lower = period.toLowerCase();
    if (lower.includes('presente') || lower.includes('actual')) {
      // Parse start year
      const match = period.match(/(\w+)\s+(\d{4})/);
      if (match) {
        const months: Record<string, number> = {
          enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5,
          julio: 6, agosto: 7, septiembre: 8, octubre: 9, noviembre: 10, diciembre: 11,
        };
        const month = months[match[1].toLowerCase()] ?? 0;
        const year = parseInt(match[2]);
        const start = new Date(year, month);
        const now = new Date();
        const diffMonths =
          (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
        const yrs = Math.floor(diffMonths / 12);
        const mos = diffMonths % 12;
        if (yrs > 0 && mos > 0) return `~${yrs} año${yrs > 1 ? 's' : ''} ${mos} mes${mos > 1 ? 'es' : ''}`;
        if (yrs > 0) return `~${yrs} año${yrs > 1 ? 's' : ''}`;
        return `~${mos} meses`;
      }
    }
    // Static range — count years between
    const years = [...period.matchAll(/\d{4}/g)].map((m) => parseInt(m[0]));
    if (years.length >= 2) {
      const diff = years[years.length - 1] - years[0];
      return `~${diff} año${diff !== 1 ? 's' : ''}`;
    }
    return '';
  }
}
