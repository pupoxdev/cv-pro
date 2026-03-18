import { Component, inject, signal, OnInit, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="tech-header" [class.scrolled]="isScrolled()">
      <div class="container">
        <div class="header-content">
          <a href="#inicio" class="logo">
            <span class="bracket">&lt;</span>
            <span class="name">JR</span>
            <span class="bracket">/&gt;</span>
          </a>

          <!-- Desktop Navigation -->
          <nav class="nav-links">
            <a href="#inicio" class="nav-link" [class.active]="activeSection() === 'inicio'"
              >Inicio</a
            >
            <a href="#sobre-mi" class="nav-link" [class.active]="activeSection() === 'sobre-mi'"
              >Sobre mí</a
            >
            <a
              href="#experiencia"
              class="nav-link"
              [class.active]="activeSection() === 'experiencia'"
              >Experiencia</a
            >
            <a
              href="#habilidades"
              class="nav-link"
              [class.active]="activeSection() === 'habilidades'"
              >Habilidades</a
            >
            <a href="#formacion" class="nav-link" [class.active]="activeSection() === 'formacion'"
              >Formación</a
            >
            <a href="#contacto" class="nav-link" [class.active]="activeSection() === 'contacto'"
              >Contacto</a
            >
          </nav>

          <!-- Mobile Menu Button -->
          <button class="mobile-menu-btn" (click)="toggleMobileMenu()" aria-label="Toggle menu">
            <span class="menu-icon">
              <span class="line"></span>
              <span class="line"></span>
              <span class="line"></span>
            </span>
          </button>
        </div>
      </div>
      <div class="header-line"></div>
    </header>

    <!-- Mobile Menu Overlay -->
    <div
      class="mobile-menu-overlay"
      [class.active]="mobileMenuOpen()"
      (click)="closeMobileMenu()"
    ></div>

    <!-- Mobile Menu Drawer -->
    <nav class="mobile-menu" [class.active]="mobileMenuOpen()">
      <button class="mobile-menu-close" (click)="closeMobileMenu()" aria-label="Close menu">
        <span class="material-icons-outlined">close</span>
      </button>

      <div class="mobile-menu-links">
        <a
          href="#inicio"
          class="mobile-nav-link"
          [class.active]="activeSection() === 'inicio'"
          (click)="closeMobileMenu()"
        >
          <span class="material-icons-outlined">home</span>
          Inicio
        </a>
        <a
          href="#sobre-mi"
          class="mobile-nav-link"
          [class.active]="activeSection() === 'sobre-mi'"
          (click)="closeMobileMenu()"
        >
          <span class="material-icons-outlined">person</span>
          Sobre mí
        </a>
        <a
          href="#experiencia"
          class="mobile-nav-link"
          [class.active]="activeSection() === 'experiencia'"
          (click)="closeMobileMenu()"
        >
          <span class="material-icons-outlined">work</span>
          Experiencia
        </a>
        <a
          href="#habilidades"
          class="mobile-nav-link"
          [class.active]="activeSection() === 'habilidades'"
          (click)="closeMobileMenu()"
        >
          <span class="material-icons-outlined">code</span>
          Habilidades
        </a>
        <a
          href="#formacion"
          class="mobile-nav-link"
          [class.active]="activeSection() === 'formacion'"
          (click)="closeMobileMenu()"
        >
          <span class="material-icons-outlined">school</span>
          Formación
        </a>
        <a
          href="#contacto"
          class="mobile-nav-link"
          [class.active]="activeSection() === 'contacto'"
          (click)="closeMobileMenu()"
        >
          <span class="material-icons-outlined">email</span>
          Contacto
        </a>
      </div>
    </nav>
  `,
  styles: [
    `
      .tech-header {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 1000;
        backdrop-filter: blur(10px);
        background: rgba(10, 10, 15, 0.8);
        border-bottom: 1px solid rgba(0, 240, 255, 0.2);
        transition: all 0.3s ease;
      }

      .tech-header.scrolled {
        background: rgba(10, 10, 15, 0.95);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
        border-bottom-color: rgba(0, 240, 255, 0.4);
      }

      .header-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1.25rem 0;
      }

      .logo {
        font-family: var(--font-mono);
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--text-primary);
        letter-spacing: -0.02em;
        transition: var(--transition-fast);
        text-decoration: none;
        z-index: 1001;
        position: relative;
      }

      .logo:hover {
        color: var(--tech-cyan);
        text-shadow: 0 0 10px var(--tech-cyan);
      }

      .bracket {
        color: var(--tech-cyan);
      }

      .name {
        margin: 0 0.25rem;
      }

      .nav-links {
        display: flex;
        gap: 2rem;
        align-items: center;
      }

      .nav-link {
        color: var(--text-secondary);
        font-size: 1rem;
        font-weight: 500;
        position: relative;
        transition: var(--transition-fast);
        padding: 0.5rem 0;
        text-decoration: none;
      }

      .nav-link::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 0;
        height: 2px;
        background: linear-gradient(90deg, var(--tech-cyan), var(--tech-magenta));
        transition: width 0.3s ease;
      }

      .nav-link:hover {
        color: var(--tech-cyan);
      }

      .nav-link:hover::after {
        width: 100%;
      }

      .nav-link.active {
        color: var(--tech-cyan);
      }

      .nav-link.active::after {
        width: 100%;
        background: linear-gradient(90deg, var(--tech-cyan), var(--tech-cyan));
      }

      /* Mobile Menu Button */
      .mobile-menu-btn {
        display: none;
        background: rgba(0, 240, 255, 0.1);
        border: 1px solid rgba(0, 240, 255, 0.3);
        color: var(--tech-cyan);
        width: 44px;
        height: 44px;
        border-radius: 8px;
        align-items: center;
        justify-content: center;
        transition: var(--transition);
        cursor: pointer;
        z-index: 1001;
        position: relative;
      }

      .mobile-menu-btn:hover {
        background: rgba(0, 240, 255, 0.2);
        border-color: var(--tech-cyan);
        box-shadow: 0 0 15px rgba(0, 240, 255, 0.4);
      }

      .menu-icon {
        display: flex;
        flex-direction: column;
        gap: 5px;
        width: 20px;
      }

      .menu-icon .line {
        width: 100%;
        height: 2px;
        background: var(--tech-cyan);
        border-radius: 2px;
        transition: var(--transition);
      }

      /* Mobile Menu Overlay */
      .mobile-menu-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(4px);
        z-index: 999;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease;
      }

      .mobile-menu-overlay.active {
        opacity: 1;
        pointer-events: all;
      }

      /* Mobile Menu Drawer */
      .mobile-menu {
        position: fixed;
        top: 0;
        right: 0;
        width: 80%;
        max-width: 320px;
        height: 100%;
        background: rgba(17, 17, 24, 0.98);
        backdrop-filter: blur(20px);
        border-left: 1px solid rgba(0, 240, 255, 0.2);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        overflow-y: auto;
        box-shadow: -4px 0 20px rgba(0, 0, 0, 0.5);
      }

      .mobile-menu.active {
        transform: translateX(0);
      }

      .mobile-menu-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: rgba(0, 240, 255, 0.1);
        border: 1px solid rgba(0, 240, 255, 0.3);
        color: var(--tech-cyan);
        width: 44px;
        height: 44px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: var(--transition);
      }

      .mobile-menu-close:hover {
        background: rgba(0, 240, 255, 0.2);
        border-color: var(--tech-cyan);
        box-shadow: 0 0 15px rgba(0, 240, 255, 0.4);
      }

      .mobile-menu-links {
        padding: 5rem 2rem 2rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .mobile-nav-link {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        color: var(--text-secondary);
        font-size: 1.1rem;
        font-weight: 500;
        text-decoration: none;
        border-radius: 8px;
        transition: var(--transition);
        border: 1px solid transparent;
      }

      .mobile-nav-link .material-icons-outlined {
        font-size: 24px;
        color: var(--tech-cyan);
      }

      .mobile-nav-link:hover {
        background: rgba(0, 240, 255, 0.1);
        border-color: rgba(0, 240, 255, 0.3);
        color: var(--tech-cyan);
        transform: translateX(4px);
      }

      .mobile-nav-link.active {
        background: rgba(0, 240, 255, 0.15);
        border-color: rgba(0, 240, 255, 0.4);
        color: var(--tech-cyan);
        box-shadow: 0 0 15px rgba(0, 240, 255, 0.2);
      }

      @media (max-width: 768px) {
        .nav-links {
          display: none;
        }

        .mobile-menu-btn {
          display: flex;
        }
      }

      .header-line {
        height: 1px;
        background: linear-gradient(
          90deg,
          transparent,
          var(--tech-cyan) 30%,
          var(--tech-magenta) 70%,
          transparent
        );
        opacity: 0.5;
      }
    `,
  ],
})
export class HeaderComponent implements OnInit, OnDestroy {
  themeService = inject(ThemeService);
  private ngZone = inject(NgZone);
  isScrolled = signal(false);
  activeSection = signal<string>('inicio');
  mobileMenuOpen = signal(false);

  private observer?: IntersectionObserver;

  ngOnInit() {
    if (typeof window !== 'undefined') {
      // Scroll listener para el header
      window.addEventListener('scroll', () => {
        this.isScrolled.set(window.scrollY > 50);
      });

      // IntersectionObserver para detectar sección activa
      this.initSectionObserver();
    }
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.set(!this.mobileMenuOpen());
    // Prevenir scroll del body cuando el menú está abierto
    if (typeof document !== 'undefined') {
      document.body.style.overflow = this.mobileMenuOpen() ? 'hidden' : '';
    }
  }

  closeMobileMenu() {
    this.mobileMenuOpen.set(false);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  private initSectionObserver() {
    // Esperar a que el DOM esté completamente cargado
    setTimeout(() => {
      const options = {
        root: null,
        rootMargin: '-20% 0px -75% 0px', // Ajustado para mejor detección
        threshold: [0, 0.1, 0.5],
      };

      this.observer = new IntersectionObserver((entries) => {
        // Filtrar solo las que están realmente visibles
        const visibleEntries = entries.filter((e) => e.isIntersecting);

        if (visibleEntries.length > 0) {
          // Tomar la primera sección visible (la más alta en la pantalla)
          const mostVisible = visibleEntries.reduce((prev, current) => {
            return current.intersectionRatio > prev.intersectionRatio ? current : prev;
          });

          const id = mostVisible.target.getAttribute('id');
          if (id) {
            // Usar NgZone para asegurar que Angular detecte el cambio
            this.ngZone.run(() => {
              this.activeSection.set(id);
            });
          }
        }
      }, options);

      // Observar todas las secciones
      const sections = [
        'inicio',
        'sobre-mi',
        'experiencia',
        'habilidades',
        'formacion',
        'contacto',
      ];
      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
          this.observer!.observe(element);
        }
      });
    }, 100); // Pequeño delay para asegurar que el DOM está listo
  }
}
