import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Profile } from '../../../../core/models/cv.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="contacto" class="section">
      <div class="container">
        <h2 class="section-title">Get In <span class="gradient-text">Touch</span></h2>

        <p class="cta-text">
          ¿Tienes un proyecto en mente o una oportunidad que compartir?<br>
          <strong>Hablemos.</strong>
        </p>

        <div class="contact-wrapper">
          <div class="contact-grid">
            <!-- Email -->
            <a [href]="'mailto:' + profile().email" class="holo-card contact-card">
              <div class="contact-icon email-icon">
                <span class="material-icons-outlined">email</span>
              </div>
              <h3 class="contact-title">Email</h3>
              <p class="contact-value">{{ profile().email }}</p>
            </a>

            <!-- Teléfono -->
            <a [href]="'tel:' + profile().phone" class="holo-card contact-card">
              <div class="contact-icon phone-icon">
                <span class="material-icons-outlined">phone</span>
              </div>
              <h3 class="contact-title">Teléfono</h3>
              <p class="contact-value">{{ profile().phone }}</p>
            </a>

            <!-- Ubicación -->
            <div class="holo-card contact-card">
              <div class="contact-icon location-icon">
                <span class="material-icons-outlined">place</span>
              </div>
              <h3 class="contact-title">Ubicación</h3>
              <p class="contact-value">{{ profile().location }}</p>
            </div>

            <!-- LinkedIn -->
            @if (profile().linkedin) {
              <a [href]="profile().linkedin" target="_blank" rel="noopener noreferrer" class="holo-card contact-card">
                <div class="contact-icon linkedin-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <h3 class="contact-title">LinkedIn</h3>
                <p class="contact-value small">Ver perfil profesional</p>
              </a>
            }

            <!-- GitHub -->
            @if (profile().github) {
              <a [href]="profile().github" target="_blank" rel="noopener noreferrer" class="holo-card contact-card">
                <div class="contact-icon github-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                </div>
                <h3 class="contact-title">GitHub</h3>
                <p class="contact-value small">Ver repositorios</p>
              </a>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .cta-text {
        text-align: center;
        font-size: 1.15rem;
        color: var(--text-secondary);
        margin-bottom: 3rem;
        line-height: 1.7;
      }

      .cta-text strong {
        color: var(--tech-cyan);
        font-size: 1.5rem;
        display: block;
        margin-top: 0.5rem;
      }

      .contact-wrapper {
        max-width: 1100px;
        margin: 0 auto;
      }

      .contact-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1.5rem;
      }

      .contact-card {
        padding: 2rem 1.5rem;
        text-align: center;
        transition: var(--transition);
        text-decoration: none;
        display: block;
      }

      a.contact-card:hover {
        transform: translateY(-5px);
      }

      .contact-icon {
        width: 72px;
        height: 72px;
        margin: 0 auto 1.25rem;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        border: 2px solid rgba(0, 240, 255, 0.3);
        transition: var(--transition);
      }

      .contact-icon .material-icons-outlined {
        font-size: 32px;
      }

      /* Email */
      .email-icon {
        background: linear-gradient(135deg, rgba(0, 240, 255, 0.15), rgba(0, 102, 255, 0.15));
        border-color: rgba(0, 240, 255, 0.35);
        color: var(--tech-cyan);
      }
      a:has(.email-icon):hover .email-icon {
        box-shadow: 0 0 20px rgba(0, 240, 255, 0.4);
        border-color: var(--tech-cyan);
      }

      /* Phone */
      .phone-icon {
        background: linear-gradient(135deg, rgba(57, 255, 20, 0.15), rgba(0, 240, 255, 0.1));
        border-color: rgba(57, 255, 20, 0.35);
        color: var(--tech-green);
      }
      a:has(.phone-icon):hover .phone-icon {
        box-shadow: 0 0 20px rgba(57, 255, 20, 0.4);
        border-color: var(--tech-green);
      }

      /* Location */
      .location-icon {
        background: linear-gradient(135deg, rgba(183, 68, 255, 0.15), rgba(255, 0, 110, 0.1));
        border-color: rgba(183, 68, 255, 0.35);
        color: var(--tech-purple);
      }

      /* LinkedIn */
      .linkedin-icon {
        background: rgba(10, 102, 194, 0.15);
        border-color: rgba(10, 102, 194, 0.4);
        color: #0a66c2;
      }
      a:has(.linkedin-icon):hover {
        border-color: rgba(10, 102, 194, 0.5);
        box-shadow: 0 8px 32px rgba(10, 102, 194, 0.2);
      }
      a:has(.linkedin-icon):hover .linkedin-icon {
        box-shadow: 0 0 20px rgba(10, 102, 194, 0.5);
        border-color: #0a66c2;
      }

      /* GitHub */
      .github-icon {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.2);
        color: var(--text-primary);
      }
      a:has(.github-icon):hover {
        border-color: rgba(255, 255, 255, 0.3);
        box-shadow: 0 8px 32px rgba(255, 255, 255, 0.08);
      }
      a:has(.github-icon):hover .github-icon {
        box-shadow: 0 0 20px rgba(255, 255, 255, 0.2);
        border-color: rgba(255, 255, 255, 0.5);
      }

      .contact-title {
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 0.6rem;
      }

      .contact-value {
        color: var(--text-secondary);
        font-size: 0.95rem;
        word-break: break-word;
      }

      .contact-value.small {
        font-size: 0.85rem;
        color: var(--tech-cyan);
      }

      a.contact-card .contact-value:not(.small) {
        color: var(--tech-cyan);
      }

      @media (max-width: 768px) {
        .contact-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      @media (max-width: 480px) {
        .contact-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class ContactComponent {
  profile = input.required<Profile>();
}
