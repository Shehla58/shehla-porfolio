import { Component } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';
import { RevealSequenceDirective } from '../../shared/directives/reveal-sequence.directive';
import { ButtonComponent } from '../../shared/ui/button/button.component';
import { IconComponent } from '../../shared/icons/social-icons.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [
    AnimateOnScrollDirective,
    RevealSequenceDirective,
    ButtonComponent,
    IconComponent,
  ],
  template: `
    <footer id="contact" class="site-footer">
      <div class="footer-orb footer-orb--left" aria-hidden="true"></div>
      <div class="footer-orb footer-orb--right" aria-hidden="true"></div>
      <div class="footer-glow" aria-hidden="true"></div>
      <div class="footer-grid-pattern grid-pattern opacity-[0.12]" aria-hidden="true"></div>

      <div class="container-main footer-inner">
        <div appAnimateOnScroll animation="fade-in-up" [delay]="0" class="footer-header">
          <span class="section-eyebrow footer-eyebrow">Contact</span>
          <h2 class="footer-title">
            Let's <span class="footer-title-gradient">connect</span>
          </h2>
          <div
            appRevealSequence
            [onScroll]="true"
            [startDelay]="400"
            [stepDelay]="0"
            class="footer-line-reveal"
          >
            <div data-reveal class="footer-accent-line" aria-hidden="true"></div>
          </div>
          <p class="footer-lead">
            Open to projects, freelance, and full-time roles. I usually reply within 24 hours.
          </p>
        </div>

        <div
          class="footer-grid"
          appRevealSequence
          [onScroll]="true"
          [startDelay]="200"
          [stepDelay]="90"
        >
          <a
            data-reveal
            [href]="'mailto:' + portfolio.email"
            class="footer-info-link footer-info-link--interactive"
          >
            <span class="footer-icon-wrap footer-icon-wrap--mail">
              <app-icon name="mail" className="h-5 w-5" />
            </span>
            <span>
              <span class="footer-info-label">Email</span>
              <span class="footer-info-value footer-info-value--highlight">{{ portfolio.email }}</span>
            </span>
          </a>

          <a
            data-reveal
            [href]="portfolio.whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-info-link footer-info-link--interactive"
          >
            <span class="footer-icon-wrap footer-icon-wrap--whatsapp">
              <app-icon name="whatsapp" className="h-5 w-5" />
            </span>
            <span>
              <span class="footer-info-label">WhatsApp</span>
              <span class="footer-info-value">{{ portfolio.phone }}</span>
            </span>
          </a>

          <div data-reveal class="footer-info-link footer-info-link--static">
            <span class="footer-icon-wrap">
              <app-icon name="map-pin" className="h-5 w-5" />
            </span>
            <span>
              <span class="footer-info-label">Location</span>
              <span class="footer-info-value">{{ portfolio.location }}</span>
            </span>
          </div>

          <div data-reveal class="footer-info-link footer-info-link--static">
            <span class="footer-icon-wrap">
              <app-icon name="code" className="h-5 w-5" />
            </span>
            <span>
              <span class="footer-info-label">Company</span>
              <span class="footer-info-value">{{ portfolio.company.name }}</span>
            </span>
          </div>
        </div>

        <div
          appAnimateOnScroll
          animation="fade-in-up"
          [delay]="120"
          class="footer-actions"
        >
          <app-button size="lg" [href]="'mailto:' + portfolio.email">
            <app-icon name="mail" className="h-4 w-4" />
            Send Email
          </app-button>
          <app-button variant="outline" size="lg" [href]="portfolio.whatsapp" [external]="true">
            <app-icon name="whatsapp" className="h-4 w-4" />
            WhatsApp
          </app-button>
        </div>

        <div
          class="footer-social-row"
          appRevealSequence
          [onScroll]="true"
          [startDelay]="280"
          [stepDelay]="70"
        >
          @for (social of portfolio.socials; track social.href) {
            <a
              data-reveal
              [href]="social.href"
              [attr.target]="social.icon === 'mail' ? null : '_blank'"
              [attr.rel]="social.icon === 'mail' ? null : 'noopener noreferrer'"
              class="footer-social-pill"
              [attr.aria-label]="social.label"
            >
              <app-icon [name]="social.icon" className="h-4 w-4" />
              {{ social.label }}
            </a>
          }
        </div>

        <div
          appAnimateOnScroll
          animation="fade-in-up"
          [delay]="200"
          class="footer-bottom"
        >
          <div class="footer-brand-line">
            <span class="footer-logo-mark">SP</span>
            <div>
              <p class="footer-name">{{ portfolio.name }}</p>
              <p class="footer-role">{{ portfolio.title }}</p>
            </div>
          </div>
          <p class="footer-copy">
            © {{ year }} {{ portfolio.name }}. Built with Angular & Tailwind.
          </p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly portfolio = PORTFOLIO;
  readonly year = new Date().getFullYear();
}
