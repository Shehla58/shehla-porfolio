import {
  AfterViewInit,
  Directive,
  ElementRef,
  inject,
  input,
  OnDestroy,
} from '@angular/core';

@Directive({
  selector: '[appRevealSequence]',
  standalone: true,
})
export class RevealSequenceDirective implements AfterViewInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private timeouts: ReturnType<typeof setTimeout>[] = [];

  /** Delay between each text step (ms) */
  stepDelay = input(140);
  /** Delay before first step starts (ms) */
  startDelay = input(150);
  /** Also animate on scroll into view (optional) */
  onScroll = input(false);

  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    if (this.onScroll()) {
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            this.runSequence();
            this.observer?.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      this.observer.observe(this.el.nativeElement);
    } else {
      this.runSequence();
    }
  }

  private runSequence(): void {
    const steps = Array.from(
      this.el.nativeElement.querySelectorAll('[data-reveal]')
    ) as HTMLElement[];

    steps.forEach((step: HTMLElement, index: number) => {
      if (step.classList.contains('reveal-step-active')) return;

      step.classList.add('reveal-step');
      const id = setTimeout(() => {
        step.classList.add('reveal-step-active');
      }, this.startDelay() + index * this.stepDelay());
      this.timeouts.push(id);
    });
  }

  ngOnDestroy(): void {
    this.timeouts.forEach(clearTimeout);
    this.observer?.disconnect();
  }
}
