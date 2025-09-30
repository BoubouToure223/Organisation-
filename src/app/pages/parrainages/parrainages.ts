import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-parrainages',
  templateUrl: './parrainages.html',
  styleUrls: ['../../pages-base.css', './parrainages.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ParrainagesComponent {
  sponsorships = [
    { id: 1, sponsor: "Boubou Touré", child: "Aminata Diallo", amount: "25,000fcfa/mois", status: "active" },
    { id: 2, sponsor: "Oumar Cissé", child: "Mamadou Sow", amount: "25,000fcfa/mois", status: "active" },
    { id: 3, sponsor: "Djibril Maiga", child: "Fatou Sow", amount: "30,000fcfa/mois", status: "active" },
    { id: 4, sponsor: "Boubou Touré", child: "Ibrahim Traoré", amount: "3,000fcfa/mois", status: "active" },
    { id: 5, sponsor: "Boubou Touré", child: "Khadija Bâ", amount: "15,000fcfa/mois", status: "active" },
    { id: 6, sponsor: "Boubou Touré", child: "Ousmane Diop", amount: "20,000fcfa/mois", status: "active" }
  ];

  filteredSponsorships = [...this.sponsorships];

  search(term: string) {
    term = term.toLowerCase();
    this.filteredSponsorships = this.sponsorships.filter(s =>
      s.sponsor.toLowerCase().includes(term) ||
      s.child.toLowerCase().includes(term) ||
      s.amount.toLowerCase().includes(term)
    );
  }
}
