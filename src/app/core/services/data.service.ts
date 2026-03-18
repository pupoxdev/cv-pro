import { Injectable, signal } from '@angular/core';
import { CVData } from '../models/cv.model';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  cvData = signal<CVData>({
    profile: {
      name: 'JERSON ROMAN',
      title: 'Tecnólogo en Desarrollo de Sistemas Informáticos',
      location: 'Bucaramanga, Colombia',
      phone: '317 450 0270',
      email: 'pupoxdev@gmail.com',
      linkedin: 'https://www.linkedin.com/in/jerson-roman',
      github: 'https://github.com/pupoxdev',
      summary:
        'Tecnólogo en Desarrollo de Sistemas Informáticos con amplia experiencia en soporte técnico, infraestructura y seguridad de la información. Enfocado en la mejora continua y resolución efectiva de problemas. Experto en gestión de procesos TI, aseguramiento técnico y continuidad operativa.',
    },
    experience: [
      {
        company: 'Electrosoftware SAS',
        role: 'Analista de Tecnología y Seguridad de la Información II',
        period: 'Diciembre 2023 – Presente',
        achievements: [
          'Evaluación y auditoría de sistemas de información',
          'Análisis de riesgos y vulnerabilidades',
          'Soporte de conectividad para procesos internos',         
          'Instalación y soporte básico de redes',
          'Gestión y resolución de tickets (Mesa de ayuda)',          
          'Gestión de incidentes de seguridad',
          'Supervisión de accesos a servidores y verificación de permisos',
          'Monitoreo y seguimiento de reportes de antivirus',          
        ],
      },
      {
        company: 'Electrosoftware SAS',
        role: 'Soporte Técnico',
        period: 'Junio 2016 – Noviembre 2023',
        achievements: [
          'Realización de mantenimientos preventivos y correctivos, logrando una reducción del 30% en fallos',
          'Diagnóstico y resolución de tickets con un 95% de efectividad',
          'Implementación de controles de seguridad y supervisión de accesos a servidores',
        ],
      },
    ],
    education: [
      {
        degree: 'Tecnólogo en Desarrollo de Sistemas Informáticos',
        institution: 'Unidades Tecnológicas de Santander (UTS)',
        year: '2023',
      },
      {
        degree: 'Técnico en Sistemas',
        institution: 'SENA',
        year: '2016',
      },      
    ],
    skills: [
      {
        category: 'Desarrollo Web',
        items: ['HTML', 'CSS', 'JavaScript', 'Lógica de Programación', 'Angular'],
      },
      {
        category: 'Soporte TI',
        items: [
          'Mantenimiento Preventivo/Correctivo',
          'Help Desk',
          'Redes LAN/WAN',
          'Infraestructura',
        ],
      },
      {
        category: 'Seguridad',
        items: ['Gestión de Antivirus', 'Control de Accesos', 'Backups', 'Políticas de Seguridad'],
      },
    ],
    certifications: [
      {
        degree: 'Desarrollo Web Front End',
        institution: 'Makaia',
        year: '2024',
      },
      {
        degree: 'Bootcamp de Programación',
        institution: 'Talento Tech MINTIC',
        year: '2024',
      },
      {
        degree: 'Auditor en SGSI y Gestión de Riesgos',
        institution: 'ICONTEC',
        year: '2025', 
      },
      {
        degree: 'Bootcamp intermedio programación',
        institution: 'Talento Tech MINTIC',
        year: '2026',
      },
    ],
  });
}
