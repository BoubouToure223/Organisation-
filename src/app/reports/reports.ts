import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.html',
  styleUrls: ['../pages-base.css', './reports.css']
})
export class ReportsComponent {
  reports = [
    {
      id: 1,
      title: 'Rapport Mensuel - Juillet 2024',
      type: 'Mensuel',
      date: '2024-07-31',
      status: 'Terminé',
      description: 'Rapport mensuel des parrainages et paiements'
    },
    {
      id: 2,
      title: 'Rapport Trimestriel - Q2 2024',
      type: 'Trimestriel',
      date: '2024-06-30',
      status: 'Terminé',
      description: 'Rapport trimestriel des performances et statistiques'
    },
    {
      id: 3,
      title: 'Rapport Annuel - 2024',
      type: 'Annuel',
      date: '2024-12-31',
      status: 'En cours',
      description: 'Rapport annuel complet des activités'
    }
  ];

  get monthlyCount(): number {
    return this.visibleReports.filter(r => r.type.toLowerCase().includes('mensuel')).length;
  }

  get quarterlyCount(): number {
    return this.visibleReports.filter(r => r.type.toLowerCase().includes('trimestr')).length;
  }

  // Filtrage par type
  filter: 'all' | 'scolaire' | 'financier' = 'all';

  get visibleReports() {
    const withoutInProgress = this.reports.filter(r => r.status !== 'En cours');
    if (this.filter === 'scolaire') {
      return withoutInProgress.filter(r => r.type.toLowerCase().includes('scol'));
    }
    if (this.filter === 'financier') {
      return withoutInProgress.filter(r => r.type.toLowerCase().includes('financ'));
    }
    return withoutInProgress;
  }

  setFilter(filter: 'all' | 'scolaire' | 'financier') {
    this.filter = filter;
  }

  generateReport() {
    alert('Génération du rapport en cours...');
  }

  downloadReport(reportId: number) {
    const report = this.reports.find(r => r.id === reportId);
    if (report) {
      alert(`Téléchargement du rapport: ${report.title}`);
    }
  }
}
