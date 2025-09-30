import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrls: ['../pages-base.css', './settings.css']
})
export class SettingsComponent {
  settings = {
    organization: 'EDUKA',
    email: 'contact@eduka.org',
    phone: '+223 73 123 45 67',
    address: 'Bamako, Mali',
    currency: 'FCFA',
    language: 'fr',
    director: 'Mme Niakalé Diakité',
    notifications: {
      email: true,
      sms: false,
      push: true,
      sponsorships: true,
      payments: true,
      reports: true
    },
    privacy: {
      dataSharing: false,
      analytics: true
    }
  };

  currentPanel: 'organization' | 'notifications' | 'account' = 'organization';

  account = {
    firstname: 'Niakalé',
    lastname: 'Diakité',
    role: 'Directrice',
    email: 'niakale.diakite@organisation-saint-joseph.org',
    phone: '+223 77 12 34 56 78'
  };

  showPanel(panel: 'organization' | 'notifications' | 'account') {
    this.currentPanel = panel;
  }

  saveSettings() {
    console.log('Sauvegarde des paramètres:', this.settings);
    alert('Paramètres sauvegardés avec succès !');
  }

  resetSettings() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser tous les paramètres ?')) {
      // Réinitialiser aux valeurs par défaut
      this.settings = {
        organization: 'EDUKA',
        email: 'contact@eduka.org',
        phone: '+221 33 123 45 67',
        address: 'Dakar, Sénégal',
        currency: 'FCFA',
        language: 'fr',
        director: 'Mme Niakalé Diakité',
        notifications: {
          email: true,
          sms: false,
          push: true,
          sponsorships: true,
          payments: true,
          reports: true
        },
        privacy: {
          dataSharing: false,
          analytics: true
        }
      };
      alert('Paramètres réinitialisés !');
    }
  }

  saveAccount() {
    console.log('Sauvegarde du compte:', this.account);
    alert('Compte sauvegardé avec succès !');
  }

  changePassword() {
    const newPassword = prompt('Veuillez saisir votre nouveau mot de passe :');
    if (newPassword) {
      if (newPassword.length < 6) {
        alert('Le mot de passe doit contenir au moins 6 caractères');
        return;
      }
      setTimeout(() => alert('Mot de passe changé avec succès'), 300);
    }
  }

  toggleTwoFactorAuth() {
    const isEnabled = confirm("Voulez-vous basculer l'authentification à deux facteurs ?");
    alert(isEnabled ? 'Authentification à deux facteurs activée' : 'Authentification à deux facteurs désactivée');
  }
}
