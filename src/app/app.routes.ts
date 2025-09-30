import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { ParrainagesComponent } from './pages/parrainages/parrainages';
import { PaymentsComponent } from './payments/payments';
import { EnfantComponent } from './enfant/enfant';
import { ReportsComponent } from './reports/reports';
import { SettingsComponent } from './settings/settings';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
  },
  { 
    path: 'parrainages', 
    component: ParrainagesComponent 
  },
  { 
    path: 'payments', 
    component: PaymentsComponent 
  },
  { 
    path: 'enfant', 
    component: EnfantComponent 
  },
  { 
    path: 'reports', 
    component: ReportsComponent 
  },
  { 
    path: 'settings', 
    component: SettingsComponent 
  },
  // Route de fallback pour les routes inexistantes
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
