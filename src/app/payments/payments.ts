import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Payment {
  icon: string;
  title: string;
  subtitle: string;
  meta: string;
  amount: string;
  date: string;
  status?: string;
}

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payments.html',
  styleUrls: ['../pages-base.css', './payments.css']
})
export class PaymentsComponent {
  activeFilter: string = 'all';
  isTransferModalOpen: boolean = false;
  transferData = {
    currentChild: '',
    reason: '',
    justification: ''
  };

  payments: Payment[] = [
    {
      icon: 'fas fa-receipt',
      title: 'Boubou Touré',
      subtitle: 'Paiement pour frais de scolarité',
      meta: 'OM',
      amount: '25,000 FCFA',
      date: '20 juillet 2024'
    },
    {
      icon: 'fas fa-exchange-alt',
      title: 'Boubou Touré',
      subtitle: 'Demande de transfert pour assurance',
      meta: 'Demande de transfert - Assurance',
      amount: '30,000 FCFA',
      date: '19 juillet 2024',
      status: 'Transfert demandé'
    },
    {
      icon: 'fas fa-receipt',
      title: 'Boubou Touré',
      subtitle: 'Paiement pour fournitures scolaires',
      meta: 'OM',
      amount: '25,000 FCFA',
      date: '18 juillet 2024'
    },
    {
      icon: 'fas fa-receipt',
      title: 'Boubou Touré',
      subtitle: 'Paiement pour uniforme',
      meta: 'OM',
      amount: '35,000 FCFA',
      date: '17 juillet 2024'
    }
  ];

  get filteredPayments(): Payment[] {
    if (this.activeFilter === 'all') {
      return this.payments;
    } else if (this.activeFilter === 'payment') {
      return this.payments.filter(p => !p.status);
    } else if (this.activeFilter === 'transfer_requested') {
      return this.payments.filter(p => p.status === 'Transfert demandé');
    }
    return this.payments;
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
    console.log('Filtre appliqué:', filter);
  }

  openTransferModal(): void {
    this.isTransferModalOpen = true;
  }

  closeTransferModal(): void {
    this.isTransferModalOpen = false;
    this.resetTransferForm();
  }

  submitTransferForm(): void {
    if (!this.transferData.currentChild || !this.transferData.reason || !this.transferData.justification) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    if (this.transferData.justification.length < 20) {
      alert('La justification doit contenir au moins 20 caractères.');
      return;
    }

    console.log('Demande de transfert envoyée:', this.transferData);
    alert('Demande de transfert envoyée avec succès !');
    this.closeTransferModal();
  }

  private resetTransferForm(): void {
    this.transferData = {
      currentChild: '',
      reason: '',
      justification: ''
    };
  }
}