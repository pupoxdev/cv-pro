import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Education } from '../../../../core/models/cv.model';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="formacion" class="section">
      <div class="container">
        <div class="edu-grid">
          <div class="edu-column">
            <h2 class="section-title">
              <span class="gradient-text">Education</span>
            </h2>

            <div class="edu-list">
              <div class="holo-card edu-card" *ngFor="let item of education()">
                <div class="edu-icon">
                  <span class="material-icons-outlined">school</span>
                </div>
                <div class="edu-content">
                  <h3 class="degree">{{ item.degree }}</h3>
                  <p class="institution">{{ item.institution }}</p>
                  <span class="edu-year">{{ item.year }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="edu-column">
            <h2 class="section-title">
              <span class="gradient-text">Certifications</span>
            </h2>

            <div class="edu-list">
              <div class="holo-card edu-card cert-card" *ngFor="let cert of certifications()">
                <div class="edu-icon cert-icon">
                  <span class="material-icons-outlined">verified</span>
                </div>
                <div class="edu-content">
                  <h3 class="degree">{{ cert.degree }}</h3>
                  <p class="institution">{{ cert.institution }}</p>
                  <span class="edu-year">{{ cert.year }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .edu-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 4rem;
        margin-top: 2rem;
      }

      @media (min-width: 900px) {
        .edu-grid {
          grid-template-columns: 1fr 1fr;
        }
      }

      .edu-list {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      .edu-card {
        padding: 1.75rem;
        display: flex;
        gap: 1.25rem;
        align-items: flex-start;
      }

      .edu-icon {
        width: 56px;
        height: 56px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0, 240, 255, 0.1);
        border: 1px solid rgba(0, 240, 255, 0.3);
        border-radius: 12px;
        color: var(--tech-cyan);
      }

      .edu-icon .material-icons-outlined {
        font-size: 28px;
      }

      .cert-icon {
        background: rgba(255, 0, 110, 0.1);
        border-color: rgba(255, 0, 110, 0.3);
        color: var(--tech-magenta);
      }

      .edu-content {
        flex: 1;
      }

      .degree {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 0.5rem;
        line-height: 1.3;
      }

      .institution {
        color: var(--text-secondary);
        margin-bottom: 0.5rem;
        font-weight: 500;
      }

      .edu-year {
        display: inline-block;
        padding: 0.25rem 0.75rem;
        background: rgba(0, 240, 255, 0.1);
        border: 1px solid rgba(0, 240, 255, 0.2);
        border-radius: 4px;
        font-family: var(--font-mono);
        font-size: 0.8rem;
        color: var(--tech-cyan);
        font-weight: 600;
      }

      .cert-card .edu-year {
        background: rgba(255, 0, 110, 0.1);
        border-color: rgba(255, 0, 110, 0.2);
        color: var(--tech-magenta);
      }
    `,
  ],
})
export class EducationComponent {
  education = input.required<Education[]>();
  certifications = input.required<Education[]>();
}
