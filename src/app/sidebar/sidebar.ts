import { Component, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { signal } from '@angular/core';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss']
})
export class SidebarComponent {
  currentRoute = signal<string>('dashboard');
  isOpen = signal<boolean>(false);

  constructor(private el: ElementRef<HTMLElement>, private router: Router) {
    // Écouter les changements de route pour mettre à jour l'état actif
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.currentRoute.set(event.urlAfterRedirects.replace('/', '') || 'dashboard');
        // Fermer le sidebar sur mobile après navigation
        if (window.innerWidth <= 768) this.isOpen.set(false);
      });
  }

  navigateTo(route: string, event?: Event) {
    event?.preventDefault();
    this.router.navigate([route]);
  }

  toggleSidebar() {
    this.isOpen.update(v => !v);
  }

  openSidebar() { this.isOpen.set(true); }
  closeSidebar() { this.isOpen.set(false); }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (window.innerWidth <= 768 && this.isOpen() && !this.el.nativeElement.contains(event.target as Node)) {
      this.isOpen.set(false);
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(e: Event) {
    if ((e.target as Window).innerWidth > 768) {
      this.isOpen.set(false);
    }
  }
}
