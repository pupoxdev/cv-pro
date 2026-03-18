import { Injectable, signal, effect, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private document = inject(DOCUMENT);

  // Initialize based on system preference
  darkMode = signal<boolean>(
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  constructor() {
    // Effect to apply class/attribute when signal changes
    effect(() => {
      if (this.darkMode()) {
        this.document.documentElement.setAttribute('data-theme', 'dark');
        this.document.documentElement.classList.add('dark');
      } else {
        this.document.documentElement.setAttribute('data-theme', 'light');
        this.document.documentElement.classList.remove('dark');
      }
    });

    // Listen to system changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      this.darkMode.set(e.matches);
    });
  }

  toggleTheme() {
    this.darkMode.update((current) => !current);
  }
}
