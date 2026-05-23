import { Component, HostListener, signal } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { scrollToSectionId } from '../../core/utils/scroll-to-section';
import { ButtonComponent } from '../../shared/ui/button/button.component';
import { IconComponent } from '../../shared/icons/social-icons.component';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ButtonComponent, IconComponent],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  readonly portfolio = PORTFOLIO;
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  scrollToHome(event: Event): void {
    this.scrollToSection(event, 'home');
  }

  scrollToSection(event: Event, id: string): void {
    event.preventDefault();
    this.closeMenu();
    scrollToSectionId(id);
  }
}
