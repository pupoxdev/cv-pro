import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="tech-footer">
      <div class="footer-line"></div>
      <div class="container">
        <div class="footer-content">
          <!-- Social links -->
          <div class="footer-social">
            <a
              *ngIf="profile.linkedin"
              [href]="profile.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="social-icon linkedin"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>

            <a
              *ngIf="profile.github"
              [href]="profile.github"
              target="_blank"
              rel="noopener noreferrer"
              class="social-icon github"
              aria-label="GitHub"
              title="GitHub"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>

            <a
              [href]="'mailto:' + profile.email"
              class="social-icon email"
              aria-label="Email"
              title="Email"
            >
              <span class="material-icons-outlined" style="font-size:20px">email</span>
            </a>
          </div>

          <p class="footer-text">
            <span class="bracket">&lt;</span>
            Built with <span class="tech-tag">Angular</span> + <span class="tech-tag">Passion</span>
            <span class="bracket">/&gt;</span>
          </p>
          <p class="footer-year">{{ currentYear }} — Jerson Roman</p>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      .tech-footer {
        padding: 3rem 0 2rem;
        margin-top: 6rem;
        position: relative;
      }

      .footer-line {
        width: 100%;
        height: 1px;
        background: linear-gradient(90deg, transparent, var(--tech-cyan), var(--tech-magenta), transparent);
        margin-bottom: 2.5rem;
      }

      .footer-content {
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .footer-social {
        display: flex;
        gap: 1rem;
        justify-content: center;
        margin-bottom: 0.5rem;
      }

      .social-icon {
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        border: 1px solid transparent;
        text-decoration: none;
        transition: var(--transition);
      }

      .social-icon.linkedin {
        background: rgba(10, 102, 194, 0.1);
        border-color: rgba(10, 102, 194, 0.3);
        color: #0a66c2;
      }
      .social-icon.linkedin:hover {
        background: rgba(10, 102, 194, 0.2);
        border-color: #0a66c2;
        box-shadow: 0 0 14px rgba(10, 102, 194, 0.4);
        transform: translateY(-3px);
      }

      .social-icon.github {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.15);
        color: var(--text-primary);
      }
      .social-icon.github:hover {
        background: rgba(255, 255, 255, 0.1);
        border-color: rgba(255, 255, 255, 0.35);
        box-shadow: 0 0 14px rgba(255, 255, 255, 0.15);
        transform: translateY(-3px);
      }

      .social-icon.email {
        background: rgba(0, 240, 255, 0.08);
        border-color: rgba(0, 240, 255, 0.25);
        color: var(--tech-cyan);
      }
      .social-icon.email:hover {
        background: rgba(0, 240, 255, 0.15);
        border-color: var(--tech-cyan);
        box-shadow: 0 0 14px rgba(0, 240, 255, 0.3);
        transform: translateY(-3px);
      }

      .footer-text {
        font-family: var(--font-mono);
        color: var(--text-secondary);
        font-size: 0.9rem;
      }

      .bracket {
        color: var(--tech-cyan);
      }

      .tech-tag {
        color: var(--tech-magenta);
        font-weight: 700;
      }

      .footer-year {
        color: var(--text-muted);
        font-size: 0.8rem;
      }
    `,
  ],
})
export class FooterComponent {
  private dataService = inject(DataService);
  profile = this.dataService.cvData().profile;
  currentYear = new Date().getFullYear();
}
