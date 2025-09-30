import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DatePipe } from '@angular/common';

interface Child {
  id: string;
  name: string;
  age: number;
  grade: string;
  gender: string;
  birthDate: string;
  organization: string;
  address: string;
  status: 'sponsored' | 'pending';
  needs: string[];
  totalExpenses: number;
  sponsor: string | null;
  school: string;
  avatar?: string;
}

interface Expense {
  name: string;
  date: string;
  reference: string;
  amount: number;
}

@Component({
  selector: 'app-child-profile',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './child-profile.html',
  styleUrls: ['./child-profile.css']
})
export class ChildProfileComponent implements OnInit {
  child: Child | null = null;
  expenses: Expense[] = [];

  private children: Child[] = [
    {
      id: '1',
      name: 'Aminata Diallo',
      age: 8,
      grade: 'CE2',
      gender: 'Fille',
      birthDate: '2016-03-15',
      organization: 'Organisation Les Lilas',
      address: 'Quartier Médina, Dakar',
      status: 'sponsored',
      needs: ['Fournitures scolaires', 'Uniforme', 'Frais de scolarité'],
      totalExpenses: 150000,
      sponsor: 'Jean Dupont',
      school: 'École Primaire Médina',
      avatar: 'https://via.placeholder.com/40'
    },
    {
      id: '2',
      name: 'Mamadou Koné',
      age: 12,
      grade: '6ème',
      gender: 'Garçon',
      birthDate: '2012-07-22',
      organization: 'Organisation Victor Hugo',
      address: 'Plateau, Abidjan',
      status: 'pending',
      needs: ['Matériel informatique', 'Livres', 'Transport'],
      totalExpenses: 200000,
      sponsor: null,
      school: 'Collège Victor Hugo',
      avatar: 'https://via.placeholder.com/40'
    },
    {
      id: '3',
      name: 'Fatou Sow',
      age: 10,
      grade: 'CM1',
      gender: 'Fille',
      birthDate: '2014-11-08',
      organization: 'Organisation Les Acacias',
      address: 'Parcelles Assainies, Dakar',
      status: 'sponsored',
      needs: ['Cantine', 'Fournitures', 'Soutien scolaire'],
      totalExpenses: 120000,
      sponsor: 'Marie Bernard',
      school: 'École Primaire Les Acacias',
      avatar: 'https://via.placeholder.com/40'
    },
    {
      id: '4',
      name: 'Ibrahim Traoré',
      age: 14,
      grade: '3ème',
      gender: 'Garçon',
      birthDate: '2010-01-30',
      organization: 'Organisation Louis Pasteur',
      address: 'Koumassi, Abidjan',
      status: 'pending',
      needs: ['Ordinateur portable', 'Cours particuliers', 'Frais d\'examen'],
      totalExpenses: 300000,
      sponsor: null,
      school: 'Collège Louis Pasteur',
      avatar: 'https://via.placeholder.com/40'
    }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const childId = this.route.snapshot.paramMap.get('id');
    if (childId) {
      this.child = this.children.find(c => c.id === childId) || null;
      if (!this.child) {
        this.router.navigate(['/enfants']);
      } else {
        this.loadExpenses();
      }
    }
  }

  loadExpenses(): void {
    // Données simulées pour les dépenses
    this.expenses = [
      { name: 'Frais de scolarité', date: '2024-01-15', reference: 'PAY-001', amount: 25000 },
      { name: 'Fournitures scolaires', date: '2024-01-10', reference: 'PAY-002', amount: 8500 },
      { name: 'Uniforme scolaire', date: '2024-01-05', reference: 'PAY-003', amount: 12000 },
      { name: 'Transport', date: '2023-12-28', reference: 'PAY-004', amount: 5000 }
    ];
  }

  addExpense(): void {
    alert('Fonctionnalité "Ajouter une dépense" non implémentée.');
    // À implémenter : ouvrir une modale ou naviguer vers un formulaire de création de dépense
  }
}