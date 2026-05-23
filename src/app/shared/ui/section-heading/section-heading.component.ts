import { Component, computed, input, signal } from '@angular/core';
import {
  TextSequenceComponent,
  TextSeqPart,
} from '../text-sequence/text-sequence.component';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [TextSequenceComponent],
  template: `
    @if (compact()) {
      <header class="shrink-0">
        @if (eyebrow()) {
          <span class="section-eyebrow">{{ eyebrow() }}</span>
        }
        <h2 class="section-heading-compact-title">
          {{ title() }}
          @if (titleAccent()) {
            <span class="text-gradient">{{ titleAccent() }}</span>
          }
        </h2>
        @if (description()) {
          <p class="section-heading-compact-desc">{{ description() }}</p>
        }
        <div class="section-heading-compact-line" aria-hidden="true"></div>
      </header>
    } @else {
      <div class="mb-4 sm:mb-5 shrink-0 section-heading-block">
        <app-text-sequence
          [parts]="sequenceParts()"
          headingUnit="word"
          unit="word"
          [stepDelay]="85"
          [headingStepDelay]="115"
          [headingLinePause]="240"
          [paragraphLinePause]="150"
          [startDelay]="120"
          [onScroll]="true"
          containerClass="space-y-2 sm:space-y-2.5"
          (sequenceComplete)="showLine.set(true)"
        />
        <div
          class="mt-4 h-[3px] w-16 sm:w-20 rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700 ease-out origin-left"
          [class.scale-x-0]="!showLine()"
          [class.scale-x-100]="showLine()"
          [class.opacity-0]="!showLine()"
          [class.opacity-100]="showLine()"
        ></div>
      </div>
    }
  `,
})
export class SectionHeadingComponent {
  eyebrow = input<string>();
  title = input.required<string>();
  titleAccent = input<string>();
  description = input<string>();
  compact = input(false);

  readonly showLine = signal(false);

  sequenceParts = computed(() => {
    const parts: TextSeqPart[] = [];
    if (this.eyebrow()) {
      parts.push({
        text: this.eyebrow()!,
        variant: 'eyebrow',
        block: true,
        unit: 'word',
        pauseAfter: 100,
      });
    }
    parts.push({
      text: this.title(),
      variant: 'heading',
      block: true,
      unit: 'word',
      pauseAfter: 120,
    });
    if (this.titleAccent()) {
      parts.push({
        text: this.titleAccent()!,
        variant: 'heading-accent',
        block: true,
        unit: 'word',
        pauseAfter: 110,
      });
    }
    if (this.description()) {
      parts.push({
        text: this.description()!,
        variant: 'paragraph',
        block: true,
        unit: 'word',
        pauseAfter: 100,
      });
    }
    return parts;
  });
}
