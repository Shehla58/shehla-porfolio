import {
  AfterViewInit,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  OnDestroy,
  output,
  signal,
} from '@angular/core';

export type TextSeqVariant =
  | 'eyebrow'
  | 'heading'
  | 'heading-accent'
  | 'heading-inline'
  | 'heading-inline-accent'
  | 'paragraph'
  | 'paragraph-strong'
  | 'email'
  | 'card-title'
  | 'subheading'
  | 'stat-value'
  | 'stat-label'
  | 'small'
  | 'caption'
  | 'accent-sm'
  | 'badge-label'
  | 'default';

/** char = letter by letter (headings); word = word by word; line = full line */
export type TextSeqUnit = 'char' | 'word' | 'line';

/** Motion style for each revealed token */
export type TextSeqMotion = 'slide' | 'wave' | 'blur' | 'pop' | 'rise';

export interface TextSeqPart {
  text: string;
  variant?: TextSeqVariant;
  block?: boolean;
  unit?: TextSeqUnit;
  motion?: TextSeqMotion;
  /** Short pause (ms) after this line — keep under 250 for smooth flow */
  pauseAfter?: number;
}

interface TextSeqGroup {
  variant: TextSeqVariant;
  block: boolean;
  unit: TextSeqUnit;
  motion: TextSeqMotion;
  items: string[];
  pauseAfter: number;
}

const HEADING_VARIANTS: ReadonlySet<TextSeqVariant> = new Set([
  'eyebrow',
  'heading',
  'heading-accent',
  'heading-inline',
  'heading-inline-accent',
  'subheading',
  'card-title',
  'stat-value',
  'badge-label',
  'email',
]);

export function isHeadingVariant(variant: TextSeqVariant): boolean {
  return HEADING_VARIANTS.has(variant);
}

@Component({
  selector: 'app-text-sequence',
  standalone: true,
  template: `
    <div [class]="containerClass()">
      @for (group of groups(); track $index; let groupIndex = $index) {
        <div
          [class]="variantClass(group.variant)"
          [class.block]="group.block"
          [class.inline-block]="!group.block"
        >
          @for (item of group.items; track $index; let itemIndex = $index) {
            @if (isVisible(groupIndex, itemIndex)) {
              <span
                class="step-text"
                [class.step-text-char]="group.unit === 'char'"
                [class.step-text-heading]="isHeadingVariant(group.variant)"
                [class.step-text-line]="group.unit === 'line'"
                [class.step-text-motion-slide]="group.motion === 'slide'"
                [class.step-text-motion-wave]="group.motion === 'wave'"
                [class.step-text-motion-blur]="group.motion === 'blur'"
                [class.step-text-motion-pop]="group.motion === 'pop'"
                [class.step-text-motion-rise]="group.motion === 'rise'"
                [class.step-text-accent]="isAccentVariant(group.variant)"
                [style.--stagger-i]="tokenIndex(groupIndex, itemIndex)"
              >
                @if (item === ' ') {
                  &nbsp;
                } @else {
                  {{ item }}
                }@if (group.unit === 'word' && itemIndex < group.items.length - 1) {
                  &nbsp;
                }
              </span>
            }
          }
        </div>
      }
    </div>
  `,
})
export class TextSequenceComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);

  parts = input.required<TextSeqPart[]>();
  /** Default for body text */
  unit = input<TextSeqUnit>('word');
  /** Headings: word-by-word (Hi → I'm → Interfaces → like …) */
  headingUnit = input<TextSeqUnit>('word');
  stepDelay = input(90);
  /** Delay between each word in headings */
  headingStepDelay = input(110);
  /** Short pause between heading lines */
  headingLinePause = input(220);
  paragraphLinePause = input(160);
  startDelay = input(180);
  onScroll = input(false);
  containerClass = input('');

  readonly sequenceComplete = output<void>();
  readonly isHeadingVariant = isHeadingVariant;

  private static readonly ACCENT_VARIANTS: ReadonlySet<TextSeqVariant> = new Set([
    'heading-accent',
    'heading-inline-accent',
    'stat-value',
    'email',
  ]);

  readonly visibleCount = signal(0);
  readonly groups = computed(() => this.buildGroups(this.parts()));

  private timeouts: ReturnType<typeof setTimeout>[] = [];
  private observer?: IntersectionObserver;
  private started = false;

  ngAfterViewInit(): void {
    if (this.onScroll()) {
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            this.play();
            this.observer?.disconnect();
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      this.observer.observe(this.host.nativeElement);
    } else {
      this.play();
    }
  }

  isVisible(groupIndex: number, itemIndex: number): boolean {
    return this.tokenIndex(groupIndex, itemIndex) < this.visibleCount();
  }

  isAccentVariant(variant: TextSeqVariant): boolean {
    return TextSequenceComponent.ACCENT_VARIANTS.has(variant);
  }

  tokenIndex(groupIndex: number, itemIndex: number): number {
    let n = 0;
    const gs = this.groups();
    for (let g = 0; g < groupIndex; g++) {
      n += gs[g].items.length;
    }
    return n + itemIndex;
  }

  totalTokens(): number {
    return this.groups().reduce((sum, g) => sum + g.items.length, 0);
  }

  variantClass(variant: TextSeqVariant): string {
    const map: Record<TextSeqVariant, string> = {
      eyebrow: 'seq-eyebrow',
      heading: 'seq-heading',
      'heading-accent': 'seq-heading-accent',
      'heading-inline': 'seq-heading-inline',
      'heading-inline-accent': 'seq-heading-inline-accent',
      paragraph: 'seq-paragraph',
      'paragraph-strong': 'seq-paragraph-strong',
      email: 'seq-email',
      'card-title': 'seq-card-title',
      subheading: 'seq-subheading',
      'stat-value': 'seq-stat-value',
      'stat-label': 'seq-stat-label',
      small: 'seq-small',
      caption: 'seq-caption',
      'accent-sm': 'seq-accent-sm',
      'badge-label': 'seq-badge-label',
      default: 'seq-default',
    };
    return map[variant];
  }

  private splitItems(text: string, unit: TextSeqUnit): string[] {
    if (unit === 'char') {
      return [...text];
    }
    if (unit === 'word') {
      return text.split(/\s+/).filter(Boolean);
    }
    return [text];
  }

  private resolveUnit(part: TextSeqPart): TextSeqUnit {
    if (part.unit) return part.unit;
    const variant = part.variant ?? 'default';
    return isHeadingVariant(variant) ? this.headingUnit() : this.unit();
  }

  private resolveMotion(part: TextSeqPart, unit: TextSeqUnit, variant: TextSeqVariant): TextSeqMotion {
    if (part.motion) return part.motion;
    if (unit === 'char' && this.isAccentVariant(variant)) return 'wave';
    if (unit === 'char') return 'rise';
    if (isHeadingVariant(variant)) return 'pop';
    if (unit === 'line') return 'blur';
    return 'slide';
  }

  private buildGroups(parts: TextSeqPart[]): TextSeqGroup[] {
    return parts.map((part) => {
      const variant = part.variant ?? 'default';
      const unit = this.resolveUnit(part);
      const text = unit === 'line' ? part.text.trim() : part.text;
      return {
        variant,
        block: part.block ?? false,
        unit,
        motion: this.resolveMotion(part, unit, variant),
        items: this.splitItems(text, unit),
        pauseAfter: part.pauseAfter ?? 0,
      };
    });
  }

  private linePauseBefore(prev: TextSeqGroup | undefined, next: TextSeqGroup): number {
    if (!prev) return 0;
    if (isHeadingVariant(prev.variant) || isHeadingVariant(next.variant)) {
      return this.headingLinePause();
    }
    return this.paragraphLinePause();
  }

  private tokenDelay(group: TextSeqGroup): number {
    if (group.unit === 'char') return this.headingStepDelay();
    return isHeadingVariant(group.variant)
      ? this.headingStepDelay()
      : this.stepDelay();
  }

  private play(): void {
    if (this.started) return;
    this.started = true;

    const gs = this.groups();
    const total = this.totalTokens();
    if (total === 0) {
      this.sequenceComplete.emit();
      return;
    }

    let elapsed = this.startDelay();
    let step = 0;

    for (let g = 0; g < gs.length; g++) {
      const group = gs[g];
      if (g > 0) {
        elapsed += this.linePauseBefore(gs[g - 1], group);
      }

      for (let i = 0; i < group.items.length; i++) {
        step++;
        const currentStep = step;
        const id = setTimeout(() => {
          this.visibleCount.set(currentStep);
          if (currentStep === total) {
            this.sequenceComplete.emit();
          }
        }, elapsed);
        this.timeouts.push(id);
        elapsed += this.tokenDelay(group);
      }

      if (group.pauseAfter > 0) {
        elapsed += group.pauseAfter;
      }
    }
  }

  ngOnDestroy(): void {
    this.timeouts.forEach(clearTimeout);
    this.observer?.disconnect();
  }
}
