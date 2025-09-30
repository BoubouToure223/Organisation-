import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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
}

@Component({
  selector: 'app-enfant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enfant.html',
  styleUrls: ['../pages-base.css', './enfant.css']
})
export class EnfantComponent implements OnInit {
  currentFilter: string = 'all';
  isAddChildModalOpen: boolean = false;
  childFormData = {
    name: '',
    age: null as number | null,
    grade: '',
    gender: '',
    address: ''
  };

  children: Child[] = [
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
      school: 'École Primaire Médina'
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
      school: 'Collège Victor Hugo'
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
      school: 'École Primaire Les Acacias'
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
      school: 'Collège Louis Pasteur'
    }
  ];

  ngOnInit(): void {
    this.loadFromStorage();
  }

  get filteredChildren(): Child[] {
    switch (this.currentFilter) {
      case 'sponsored':
        return this.children.filter(child => child.status === 'sponsored');
      case 'pending':
        return this.children.filter(child => child.status === 'pending');
      default:
        return this.children;
    }
  }

  setFilter(filter: string): void {
    this.currentFilter = filter;
    console.log('Filtre appliqué:', filter);
  }

  openAddChildModal(): void {
    this.isAddChildModalOpen = true;
  }

  closeAddChildModal(): void {
    this.isAddChildModalOpen = false;
    this.resetChildForm();
  }

  submitChildForm(): void {
    if (!this.childFormData.name || !this.childFormData.age || !this.childFormData.grade || !this.childFormData.gender) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    if (this.childFormData.age < 3 || this.childFormData.age > 18) {
      alert('L\'âge doit être compris entre 3 et 18 ans.');
      return;
    }

    const newChild: Child = {
      id: this.generateId(),
      name: this.childFormData.name,
      age: this.childFormData.age,
      grade: this.childFormData.grade,
      gender: this.childFormData.gender,
      address: this.childFormData.address || '',
      status: 'pending',
      totalExpenses: 0,
      sponsor: null,
      organization: 'Organisation Les Lauriers',
      birthDate: new Date().toISOString().split('T')[0],
      needs: ['Fournitures scolaires'],
      school: 'École Primaire'
    };

    this.children.push(newChild);
    this.saveToStorage();
    alert(`${newChild.name} a été ajouté avec succès !`);
    this.closeAddChildModal();
  }

  showChildDetails(childId: string): void {
    const child = this.children.find(c => c.id === childId);
    if (child) {
      alert(`Détails de ${child.name}\nÂge: ${child.age} ans\nClasse: ${child.grade}\nStatut: ${child.status === 'sponsored' ? 'Parrainé' : 'En attente'}\nAdresse: ${child.address || 'Non renseignée'}`);
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private loadFromStorage(): void {
    try {
      const storedData = localStorage.getItem('educonnect-children');
      if (storedData) {
        this.children = JSON.parse(storedData);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem('educonnect-children', JSON.stringify(this.children));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des données:', error);
    }
  }

  private resetChildForm(): void {
    this.childFormData = {
      name: '',
      age: null,
      grade: '',
      gender: '',
      address: ''
    };
  }
}