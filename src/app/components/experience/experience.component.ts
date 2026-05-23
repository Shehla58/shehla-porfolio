import { Component } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { SectionHeadingComponent } from '../../shared/ui/section-heading/section-heading.component';
import { BadgeComponent } from '../../shared/ui/badge/badge.component';
import { IconComponent } from '../../shared/icons/social-icons.component';
import {
  TextSequenceComponent,
  TextSeqPart,
} from '../../shared/ui/text-sequence/text-sequence.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [SectionHeadingComponent, BadgeComponent, IconComponent, TextSequenceComponent],
  template: `
    <section id="experience" class="page-section">
      <div class="container-main">
        <app-section-heading
          eyebrow="Experience"
          title="Professional"
          titleAccent="journey"
          description="Merik Solution · Islamabad."
        />

        <div class="section-content">
          @for (job of portfolio.experience; track job.company) {
            <article class="experience-card gradient-border hover-lift">
              <div class="glass-strong rounded-xl p-4 sm:p-5">
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 class="font-display text-lg font-bold text-foreground">{{ job.role }}</h3>
                    <p class="text-[0.9375rem] font-medium text-primary mt-0.5">{{ job.company }}</p>
                  </div>
                  <span
                    class="text-xs rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-medium text-primary whitespace-nowrap"
                  >
                    {{ job.period }}
                  </span>
                </div>
                <p class="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <app-icon name="map-pin" className="h-4 w-4 text-accent shrink-0" />
                  {{ job.location }}
                </p>
                <div class="mt-4 flex gap-2.5">
                  <span class="text-accent shrink-0 mt-1">›</span>
                  <app-text-sequence
                    [parts]="bulletParts(job.description)"
                    unit="line"
                    [stepDelay]="280"
                    [onScroll]="true"
                    containerClass="flex-1 space-y-2 section-prose"
                  />
                </div>
                <div class="mt-3 flex flex-wrap gap-2">
                  @for (tech of job.technologies; track tech) {
                    <app-badge variant="outline">{{ tech }}</app-badge>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  readonly portfolio = PORTFOLIO;

  bulletParts(items: string[]): TextSeqPart[] {
    return items.map((text) => ({
      text,
      variant: 'paragraph' as const,
      block: true,
      unit: 'line' as const,
    }));
  }
}
