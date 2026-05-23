import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { scrollToSectionId } from '../../core/utils/scroll-to-section';
import { ButtonComponent } from '../../shared/ui/button/button.component';

const HERO_IMAGE = 'assets/images/hero-office.jpg';
const HERO_IMAGE_VERSION = '11';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './hero.component.html',
})
export class HeroComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  readonly portfolio = PORTFOLIO;

  readonly photoFailed = signal(false);
  readonly photoUrl = signal(this.buildPhotoUrl());

  readonly heroStats = [
    { value: '2+', label: 'Years' },
    { value: '10+', label: 'Projects' },
    { value: '3', label: 'Stacks' },
  ];

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.photoUrl.set(this.buildPhotoUrl(HERO_IMAGE));
    }
  }

  onPhotoLoad(): void {
    this.photoFailed.set(false);
  }

  scrollToProjects(event: Event): void {
    event.preventDefault();
    scrollToSectionId('projects');
  }

  onPhotoError(): void {
    this.photoFailed.set(true);
  }

  private buildPhotoUrl(imagePath: string = HERO_IMAGE): string {
    const path = `${imagePath}?v=${HERO_IMAGE_VERSION}`;
    if (!isPlatformBrowser(this.platformId)) {
      return path;
    }
    const base = document.querySelector('base')?.getAttribute('href') ?? '/';
    const origin = window.location.origin;
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    return `${origin}${normalizedBase}${cleanPath}`;
  }
}
