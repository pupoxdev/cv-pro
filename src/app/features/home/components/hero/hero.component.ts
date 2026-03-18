import { Component, input, OnInit, OnDestroy, NgZone, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Profile } from '../../../../core/models/cv.model';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="inicio" class="hero-tech">
      <div class="container">
        <div class="hero-content">
          <div class="status-badge">
            <span class="pulse-dot"></span>
            <span class="mono-text">AVAILABLE FOR WORK</span>
          </div>

          <h1 class="hero-name">
            {{ profile().name }}
          </h1>

          <h2 class="hero-title">
            <span class="typing-text">{{ displayedTitle }}</span><span class="cursor">|</span>
          </h2>

          <div class="hero-meta">
            <div class="meta-item">
              <span class="material-icons-outlined icon">place</span>
              <span>{{ profile().location }}</span>
            </div>
            <div class="meta-item">
              <span class="material-icons-outlined icon">email</span>
              <span>{{ profile().email }}</span>
            </div>
            <div class="meta-item">
              <span class="material-icons-outlined icon">phone</span>
              <span>{{ profile().phone }}</span>
            </div>
          </div>

          <div class="social-links">
            @if (profile().linkedin) {
              <a [href]="profile().linkedin" target="_blank" rel="noopener noreferrer" class="social-btn linkedin" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
            }
            @if (profile().github) {
              <a [href]="profile().github" target="_blank" rel="noopener noreferrer" class="social-btn github" aria-label="GitHub">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
            }
          </div>

          <div class="hero-actions">
            <a href="mailto:{{ profile().email }}" class="btn btn-tech">
              <span class="material-icons-outlined">send</span>
              CONTACT ME
            </a>
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
              <span class="material-icons-outlined">description</span>
              DOWNLOAD CV
            </a>
          </div>
        </div>

        <!-- Scroll indicator -->
        <div class="scroll-indicator">
          <span class="scroll-label mono-text">SCROLL</span>
          <div class="scroll-arrow">
            <span class="material-icons-outlined">keyboard_arrow_down</span>
          </div>
        </div>

        <!-- Decorative code snippets floating -->
        <div class="code-bg">
          <div class="code-line" *ngFor="let line of codeLines">{{ line }}</div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .hero-tech {
        min-height: 100vh;
        display: flex;
        align-items: center;
        position: relative;
        padding-top: 100px;
      }

      .hero-content {
        position: relative;
        z-index: 2;
        max-width: 900px;
      }

      .status-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.5rem 1.25rem;
        background: rgba(57, 255, 20, 0.1);
        border: 1px solid rgba(57, 255, 20, 0.3);
        border-radius: 100px;
        margin-bottom: 2rem;
      }

      .pulse-dot {
        width: 8px;
        height: 8px;
        background: var(--tech-green);
        border-radius: 50%;
        animation: pulse 2s ease-in-out infinite;
        box-shadow: 0 0 10px var(--tech-green);
      }

      @keyframes pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.5; transform: scale(0.9); }
      }

      .mono-text {
        font-family: var(--font-mono);
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.15em;
        color: var(--tech-green);
      }

      .hero-name {
        font-size: clamp(2.5rem, 8vw, 5.5rem);
        font-weight: 900;
        line-height: 1;
        margin-bottom: 1rem;
        letter-spacing: -0.04em;
        color: var(--text-primary);
        text-shadow: 0 0 30px rgba(255, 255, 255, 0.1);
      }

      .hero-title {
        font-size: clamp(1.25rem, 3.5vw, 2rem);
        font-weight: 600;
        margin-bottom: 2.5rem;
        line-height: 1.2;
        color: var(--tech-cyan);
        font-family: var(--font-mono);
        min-height: 2.5em;
      }

      .typing-text {
        background: linear-gradient(135deg, var(--tech-cyan), var(--tech-magenta), var(--tech-purple));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .cursor {
        color: var(--tech-cyan);
        animation: blink 0.75s step-end infinite;
        -webkit-text-fill-color: var(--tech-cyan);
      }

      @keyframes blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
      }

      .hero-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 1.5rem;
        margin-bottom: 1.75rem;
        color: var(--text-secondary);
      }

      .meta-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.95rem;
      }

      .meta-item .icon {
        color: var(--tech-cyan);
        font-size: 1.2rem;
      }

      /* Social links */
      .social-links {
        display: flex;
        gap: 0.75rem;
        margin-bottom: 2rem;
        flex-wrap: wrap;
      }

      .social-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: 8px;
        font-size: 0.85rem;
        font-weight: 600;
        font-family: var(--font-mono);
        letter-spacing: 0.05em;
        text-decoration: none;
        transition: var(--transition);
        border: 1px solid transparent;
      }

      .social-btn.linkedin {
        background: rgba(10, 102, 194, 0.15);
        border-color: rgba(10, 102, 194, 0.4);
        color: #0a66c2;
      }

      .social-btn.linkedin:hover {
        background: rgba(10, 102, 194, 0.25);
        border-color: #0a66c2;
        box-shadow: 0 0 15px rgba(10, 102, 194, 0.4);
        transform: translateY(-2px);
      }

      .social-btn.github {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.2);
        color: var(--text-primary);
      }

      .social-btn.github:hover {
        background: rgba(255, 255, 255, 0.1);
        border-color: rgba(255, 255, 255, 0.4);
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.15);
        transform: translateY(-2px);
      }

      .hero-actions {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
      }

      /* Scroll indicator */
      .scroll-indicator {
        position: absolute;
        bottom: 2.5rem;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        opacity: 0.5;
        animation: fade-bounce 2s ease-in-out infinite;
        z-index: 2;
      }

      .scroll-label {
        font-size: 0.7rem;
        letter-spacing: 0.2em;
      }

      .scroll-arrow .material-icons-outlined {
        font-size: 24px;
        color: var(--tech-cyan);
      }

      @keyframes fade-bounce {
        0%, 100% { opacity: 0.4; transform: translateX(-50%) translateY(0); }
        50% { opacity: 0.8; transform: translateX(-50%) translateY(6px); }
      }

      /* Floating code background */
      .code-bg {
        position: absolute;
        right: -10%;
        top: 20%;
        width: 50%;
        opacity: 0.05;
        font-family: var(--font-mono);
        font-size: 0.85rem;
        color: var(--tech-cyan);
        pointer-events: none;
        z-index: 1;
      }

      .code-line {
        margin: 0.5rem 0;
        animation: float-up 20s linear infinite;
      }

      .code-line:nth-child(2) { animation-delay: -2s; }
      .code-line:nth-child(3) { animation-delay: -4s; }
      .code-line:nth-child(4) { animation-delay: -6s; }

      @keyframes float-up {
        0% { transform: translateY(100vh); }
        100% { transform: translateY(-100vh); }
      }

      @media (max-width: 768px) {
        .code-bg { display: none; }
        .hero-actions {
          flex-direction: column;
          width: 100%;
        }
        .btn {
          width: 100%;
          justify-content: center;
        }
        .hero-meta {
          gap: 1rem;
        }
        .scroll-indicator {
          display: none;
        }
      }

      @media (max-width: 425px) {
        .hero-name {
          font-size: clamp(2rem, 10vw, 3rem);
          margin-bottom: 0.75rem;
        }
        .hero-title {
          font-size: clamp(1rem, 4.5vw, 1.4rem);
          margin-bottom: 2rem;
        }
        .hero-meta {
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .meta-item {
          font-size: 0.85rem;
        }
      }
    `,
  ],
})
export class HeroComponent implements OnInit, OnDestroy {
  profile = input.required<Profile>();

  private ngZone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  codeLines = [
    'const developer = {',
    '  skills: ["Angular", "TypeScript", "Security"],',
    '  experience: "10+ years",',
    '  passionate: true,',
    '  available: true',
    '};',
    '',
    'function solve(problem) {',
    '  return creativity + skills;',
    '}',
  ];

  titles = [
    'Analista de Tecnología & Seguridad',
    'Desarrollador Web Frontend',
    'Especialista en Soporte TI',
    'Auditor SGSI & Gestión de Riesgos',
  ];

  displayedTitle = '';
  private titleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private timer?: ReturnType<typeof setTimeout>;

  ngOnInit() {
    // Run timer outside Angular zone to avoid triggering unnecessary CD cycles,
    // but jump back in for each state mutation so the view updates correctly.
    this.ngZone.runOutsideAngular(() => {
      this.typeNextChar();
    });
  }

  ngOnDestroy() {
    if (this.timer) clearTimeout(this.timer);
  }

  private typeNextChar() {
    const current = this.titles[this.titleIndex];

    if (!this.isDeleting) {
      const next = current.substring(0, this.charIndex + 1);
      this.ngZone.run(() => {
        this.displayedTitle = next;
        this.cdr.markForCheck();
      });
      this.charIndex++;

      if (this.charIndex === current.length) {
        this.isDeleting = true;
        this.timer = setTimeout(() => this.typeNextChar(), 2200);
        return;
      }
    } else {
      const next = current.substring(0, this.charIndex - 1);
      this.ngZone.run(() => {
        this.displayedTitle = next;
        this.cdr.markForCheck();
      });
      this.charIndex--;

      if (this.charIndex === 0) {
        this.isDeleting = false;
        this.titleIndex = (this.titleIndex + 1) % this.titles.length;
        this.timer = setTimeout(() => this.typeNextChar(), 400);
        return;
      }
    }

    const speed = this.isDeleting ? 45 : 70;
    this.timer = setTimeout(() => this.typeNextChar(), speed);
  }
}
