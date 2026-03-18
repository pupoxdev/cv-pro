import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="sobre-mi" class="section">
      <div class="container">
        <h2 class="section-title">About <span class="gradient-text">Me</span></h2>

        <div class="holo-card about-card">
          <div class="quote-mark">"</div>
          <p class="about-text">{{ summary() }}</p>
          <div class="neon-line"></div>
        </div>

        <!-- Key stats -->
        <div class="stats-grid">
          <div class="stat-card holo-card">
            <div class="stat-number gradient-text">10+</div>
            <div class="stat-label">Años de experiencia</div>
            <div class="stat-icon">
              <span class="material-icons-outlined">workspace_premium</span>
            </div>
          </div>
          <div class="stat-card holo-card">
            <div class="stat-number gradient-text">95%</div>
            <div class="stat-label">Efectividad en tickets</div>
            <div class="stat-icon">
              <span class="material-icons-outlined">task_alt</span>
            </div>
          </div>
          <div class="stat-card holo-card">
            <div class="stat-number gradient-text">30%</div>
            <div class="stat-label">Reducción de fallos</div>
            <div class="stat-icon">
              <span class="material-icons-outlined">trending_down</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .about-card {
        max-width: 900px;
        margin: 0 auto;
        padding: 3rem;
        position: relative;
      }

      .quote-mark {
        position: absolute;
        top: 1rem;
        left: 1rem;
        font-size: 6rem;
        font-family: Georgia, serif;
        color: var(--tech-cyan);
        opacity: 0.15;
        line-height: 1;
      }

      .about-text {
        font-size: 1.2rem;
        line-height: 1.8;
        color: var(--text-secondary);
        position: relative;
        z-index: 1;
        font-weight: 400;
      }

      .neon-line {
        width: 100px;
        margin-top: 2rem;
      }

      /* Stats */
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1.5rem;
        max-width: 900px;
        margin: 2rem auto 0;
      }

      .stat-card {
        padding: 2rem 1.5rem;
        text-align: center;
        position: relative;
        overflow: hidden;
      }

      .stat-number {
        font-size: clamp(2.5rem, 5vw, 3.5rem);
        font-weight: 900;
        letter-spacing: -0.04em;
        line-height: 1;
        margin-bottom: 0.5rem;
      }

      .stat-label {
        font-size: 0.85rem;
        color: var(--text-muted);
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }

      .stat-icon {
        position: absolute;
        bottom: 1rem;
        right: 1rem;
        opacity: 0.08;
      }

      .stat-icon .material-icons-outlined {
        font-size: 48px;
        color: var(--tech-cyan);
      }

      @media (max-width: 768px) {
        .about-card {
          padding: 2rem 1.5rem;
        }
        .about-text {
          font-size: 1.05rem;
          line-height: 1.7;
        }
        .quote-mark {
          font-size: 4rem;
        }
        .stats-grid {
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        .stat-card {
          padding: 1.5rem;
        }
      }

      @media (max-width: 600px) {
        .stats-grid {
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }
        .stat-number {
          font-size: clamp(1.75rem, 7vw, 2.5rem);
        }
        .stat-card {
          padding: 1.25rem 0.75rem;
        }
      }

      @media (max-width: 425px) {
        .about-card {
          padding: 1.5rem;
        }
        .about-text {
          font-size: 1rem;
          line-height: 1.65;
        }
      }
    `,
  ],
})
export class AboutComponent {
  summary = input.required<string>();
}
