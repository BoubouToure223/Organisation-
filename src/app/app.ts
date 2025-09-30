import { Component, ElementRef, HostListener } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  sidebarOpen = signal<boolean>(false);

  constructor(private el: ElementRef<HTMLElement>) {}

  toggleSidebar() {
    this.sidebarOpen.update(v => !v);
  }

  openSidebar() { 
    this.sidebarOpen.set(true); 
  }

  closeSidebar() { 
    this.sidebarOpen.set(false); 
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (window.innerWidth <= 768 && this.sidebarOpen() && !this.el.nativeElement.contains(event.target as Node)) {
      this.sidebarOpen.set(false);
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(e: Event) {
    if ((e.target as Window).innerWidth > 768) {
      this.sidebarOpen.set(false);
    }
  }
}
