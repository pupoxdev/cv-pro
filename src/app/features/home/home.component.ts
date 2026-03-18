import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { EducationComponent } from './components/education/education.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    EducationComponent,
    SkillsComponent,
    ContactComponent,
  ],
  template: `
    <app-hero [profile]="dataService.cvData().profile"></app-hero>
    <app-about [summary]="dataService.cvData().profile.summary"></app-about>
    <app-experience [experience]="dataService.cvData().experience"></app-experience>
    <app-skills [skills]="dataService.cvData().skills"></app-skills>
    <app-education
      [education]="dataService.cvData().education"
      [certifications]="dataService.cvData().certifications"
    ></app-education>
    <app-contact [profile]="dataService.cvData().profile"></app-contact>
  `,
})
export class HomeComponent {
  dataService = inject(DataService);
}
