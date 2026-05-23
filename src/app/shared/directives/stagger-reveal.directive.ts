import {
  AfterViewInit,
  Directive,
  ElementRef,
  inject,
  input,
  OnDestroy,
} from '@angular/core';

@Directive({
  selector: '[appStaggerReveal]',
  standalone: true,
})
export class StaggerRevealDirective implements AfterViewInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;
  private timeouts: ReturnType<typeof setTimeout>[] = [];
  private played = false;

  /** Delay between each child (ms) */
  stagger = input(90);
  startDelay = input(80);
  onScroll = input(true);
  threshold = input(0.12);

  ngAfterViewInit(): void {
    if (this.onScroll()) {
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            this.reveal();
            this.observer?.disconnect();
          }
        },
        { threshold: this.threshold(), rootMargin: '0px 0px -40px 0px' }
      );
      this.observer.observe(this.el.nativeElement);
    } else {
      this.reveal();
    }
  }

  private reveal(): void {
    if (this.played) return;
    this.played = true;

    const items = Array.from(
      this.el.nativeElement.querySelectorAll('[data-stagger]')
    ) as HTMLElement[];

    items.forEach((item, index) => {
      item.classList.add('stagger-item');
      const id = setTimeout(() => {
        item.classList.add('stagger-item--visible');
      }, this.startDelay() + index * this.stagger());
      this.timeouts.push(id);
    });
  }

  ngOnDestroy(): void {
    this.timeouts.forEach(clearTimeout);
    this.observer?.disconnect();
  }
}
