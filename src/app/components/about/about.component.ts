import { Component } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { SectionHeadingComponent } from '../../shared/ui/section-heading/section-heading.component';
import { BadgeComponent } from '../../shared/ui/badge/badge.component';
import {
  TextSequenceComponent,
  TextSeqPart,
} from '../../shared/ui/text-sequence/text-sequence.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SectionHeadingComponent, BadgeComponent, TextSequenceComponent],
  template: `
    <section id="about" class="page-section">
      <div class="container-main">
        <app-section-heading
          eyebrow="About"
          title="Interfaces that feel"
          titleAccent="effortless"
          description="Angular · React · .NET — shipped in production."
        />

        <div class="section-content">
          <div class="grid gap-6 md:grid-cols-2 md:items-start lg:gap-8">
            <div>
              <app-text-sequence
                [parts]="aboutParts"
                unit="word"
                [stepDelay]="75"
                [paragraphLinePause]="120"
                [startDelay]="0"
                [onScroll]="true"
                containerClass="space-y-3"
              />
              <div class="flex flex-wrap gap-2 mt-4">
                @for (highlight of highlights; track highlight) {
                  <app-badge variant="secondary">{{ highlight }}</app-badge>
                }
              </div>
            </div>

            <div class="stat-grid">
              @for (stat of stats; track stat.label) {
                <div class="stat-card">
                  <div class="stat-card-value">{{ stat.value }}</div>
                  <div class="stat-card-label">{{ stat.label }}</div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  readonly portfolio = PORTFOLIO;
  readonly highlights = ['Angular', 'React', 'Responsive UI', 'APIs', 'Performance'];
  readonly stats = [
    { value: '2+', label: 'Years experience' },
    { value: '10+', label: 'Projects' },
    { value: '3', label: 'Core stacks' },
    { value: '100%', label: 'Dedicated' },
  ];

  readonly aboutParts: TextSeqPart[] = [
    { text: PORTFOLIO.about, variant: 'paragraph', block: true },
    {
      text: 'I focus on accessible UI, design systems, and smooth handoff with backend teams.',
      variant: 'paragraph',
      block: true,
    },
  ];
}
