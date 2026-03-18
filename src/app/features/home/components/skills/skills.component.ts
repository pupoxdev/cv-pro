import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Skill } from '../../../../core/models/cv.model';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="habilidades" class="section">
      <div class="container">
        <h2 class="section-title"><span class="gradient-text">Skills</span> & Expertise</h2>

        <div class="bento-grid">
          <div
            class="holo-card skill-card"
            *ngFor="let skill of skills(); let i = index"
            [class.featured]="i === 0"
            [attr.data-category]="getCategoryKey(skill.category)"
          >
            <div class="card-header">
              <div class="icon-wrapper" [class]="'icon-' + getCategoryKey(skill.category)">
                <span class="material-icons-outlined skill-icon">
                  {{ getIcon(skill.category) }}
                </span>
              </div>
              <div>
                <h3 class="category-name">{{ skill.category }}</h3>
                <p class="category-count">{{ skill.items.length }} habilidades</p>
              </div>
            </div>

            <div class="skills-list">
              <span class="skill-tag" *ngFor="let item of skill.items" [class]="'tag-' + getCategoryKey(skill.category)">
                <span class="tag-dot" [class]="'dot-' + getCategoryKey(skill.category)"></span>
                {{ item }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .bento-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.5rem;
        margin-top: 2rem;
      }

      @media (min-width: 900px) {
        .featured {
          grid-column: span 2;
        }
        .featured .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .featured .skill-tag {
          width: auto;
        }
      }

      .skill-card {
        padding: 2rem;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        min-height: 200px;
      }

      .card-header {
        display: flex;
        align-items: center;
        gap: 1rem;
      }

      .icon-wrapper {
        width: 56px;
        height: 56px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        border: 1px solid rgba(0, 240, 255, 0.3);
        flex-shrink: 0;
      }

      /* Web category — cyan */
      .icon-web {
        background: linear-gradient(135deg, rgba(0, 240, 255, 0.2), rgba(0, 102, 255, 0.2));
        border-color: rgba(0, 240, 255, 0.4);
      }
      /* TI support category — green */
      .icon-soporte {
        background: linear-gradient(135deg, rgba(57, 255, 20, 0.15), rgba(0, 240, 255, 0.1));
        border-color: rgba(57, 255, 20, 0.35);
      }
      /* Security category — magenta */
      .icon-seguridad {
        background: linear-gradient(135deg, rgba(255, 0, 110, 0.2), rgba(183, 68, 255, 0.2));
        border-color: rgba(255, 0, 110, 0.4);
      }

      .skill-icon {
        font-size: 28px;
        color: var(--tech-cyan);
      }
      [data-category="soporte"] .skill-icon { color: var(--tech-green); }
      [data-category="seguridad"] .skill-icon { color: var(--tech-magenta); }

      .category-name {
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 0.15rem;
      }

      .category-count {
        font-size: 0.78rem;
        color: var(--text-muted);
        font-family: var(--font-mono);
        letter-spacing: 0.05em;
      }

      .skills-list {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
      }

      .skill-tag {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.6rem 1rem;
        background: rgba(0, 240, 255, 0.05);
        border: 1px solid rgba(0, 240, 255, 0.15);
        border-radius: 8px;
        font-size: 0.92rem;
        font-weight: 500;
        color: var(--text-secondary);
        transition: var(--transition);
        font-family: var(--font-mono);
      }

      /* TI tag */
      .tag-soporte {
        background: rgba(57, 255, 20, 0.05);
        border-color: rgba(57, 255, 20, 0.15);
      }
      .tag-soporte:hover {
        background: rgba(57, 255, 20, 0.1);
        border-color: var(--tech-green);
        transform: translateX(4px);
        color: var(--tech-green);
        box-shadow: 0 0 12px rgba(57, 255, 20, 0.2);
      }

      /* Security tag */
      .tag-seguridad {
        background: rgba(255, 0, 110, 0.05);
        border-color: rgba(255, 0, 110, 0.15);
      }
      .tag-seguridad:hover {
        background: rgba(255, 0, 110, 0.1);
        border-color: var(--tech-magenta);
        transform: translateX(4px);
        color: var(--tech-magenta);
        box-shadow: 0 0 12px rgba(255, 0, 110, 0.2);
      }

      /* Web tag (default) */
      .tag-web:hover {
        background: rgba(0, 240, 255, 0.1);
        border-color: var(--tech-cyan);
        transform: translateX(4px);
        color: var(--tech-cyan);
        box-shadow: 0 0 12px rgba(0, 240, 255, 0.2);
      }

      .tag-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .dot-web { background: var(--tech-cyan); box-shadow: 0 0 6px var(--tech-cyan); }
      .dot-soporte { background: var(--tech-green); box-shadow: 0 0 6px var(--tech-green); }
      .dot-seguridad { background: var(--tech-magenta); box-shadow: 0 0 6px var(--tech-magenta); }
    `,
  ],
})
export class SkillsComponent {
  skills = input.required<Skill[]>();

  getCategoryKey(category: string): string {
    const lower = category.toLowerCase();
    if (lower.includes('web') || lower.includes('desarrollo')) return 'web';
    if (lower.includes('soporte') || lower.includes('ti')) return 'soporte';
    if (lower.includes('seguridad')) return 'seguridad';
    return 'web';
  }

  getIcon(category: string): string {
    const key = this.getCategoryKey(category);
    if (key === 'web') return 'code';
    if (key === 'soporte') return 'support_agent';
    if (key === 'seguridad') return 'security';
    return 'terminal';
  }
}
