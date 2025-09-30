import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';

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
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './enfant.html',
  styleUrls: ['../pages-base.css', './enfant.css']
})
export class EnfantComponent implements OnInit {
  childForm: FormGroup;
  isAddChildModalOpen = false;
  previewImage: string | null = null;
  currentFilter = 'all';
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

  constructor(private fb: FormBuilder, private router: Router) {
    this.childForm = this.fb.group({
      prenom: ['', Validators.required],
      nom: ['', Validators.required],
      dateNaissance: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(0), Validators.max(18)]],
      genre: ['', Validators.required],
      nationalite: [''],
      niveauScolaire: ['', Validators.required],
      ecole: [''],
      classe: [''],
      performanceScolaire: [''],
      nomParent: [''],
      telephone: [''],
      email: ['', [Validators.email]],
      situationFamiliale: [''],
      besoins: this.fb.array([]),
      montantParrainage: ['', [Validators.min(0)]]
    });
  }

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

  get besoins(): FormArray {
    return this.childForm.get('besoins') as FormArray;
  }

  onBesoinsChange(event: any): void {
    const value = event.target.value;
    const checked = event.target.checked;
    if (checked) {
      this.besoins.push(this.fb.control(value));
    } else {
      const index = this.besoins.controls.findIndex(x => x.value === value);
      this.besoins.removeAt(index);
    }
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.previewImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  openAddChildModal(): void {
    this.isAddChildModalOpen = true;
  }

  closeAddChildModal(): void {
    this.isAddChildModalOpen = false;
    this.childForm.reset();
    this.previewImage = null;
  }

  submitChildForm(): void {
    if (this.childForm.valid) {
      const formValue = this.childForm.value;
      const newChild: Child = {
        id: this.generateId(),
        name: `${formValue.prenom} ${formValue.nom}`,
        age: formValue.age,
        grade: formValue.classe || formValue.niveauScolaire,
        gender: formValue.genre === 'masculin' ? 'Garçon' : 'Fille',
        birthDate: formValue.dateNaissance,
        organization: 'Organisation Les Lauriers',
        address: '',
        status: 'pending',
        needs: formValue.besoins,
        totalExpenses: formValue.montantParrainage || 0,
        sponsor: null,
        school: formValue.ecole || 'École Primaire'
      };
      this.children.push(newChild);
      this.saveToStorage();
      alert(`${newChild.name} a été ajouté avec succès !`);
      this.closeAddChildModal();
    } else {
      alert('Veuillez remplir tous les champs obligatoires ⚠️');
      this.childForm.markAllAsTouched();
    }
  }

  showChildDetails(childId: string): void {
    this.router.navigate(['/enfant', childId]);
  }

  setFilter(filter: string): void {
    this.currentFilter = filter;
    console.log('Filtre appliqué:', filter);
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
}