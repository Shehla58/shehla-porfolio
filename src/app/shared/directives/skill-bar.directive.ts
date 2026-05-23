import {
  Directive,
  ElementRef,
  inject,
  input,
  OnDestroy,
  OnInit,
} from '@angular/core';

@Directive({
  selector: '[appSkillBar]',
  standalone: true,
})
export class SkillBarDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  level = input.required<number>();

  ngOnInit(): void {
    const element = this.el.nativeElement;
    element.style.width = '0%';

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            requestAnimationFrame(() => {
              element.style.width = `${this.level()}%`;
              element.classList.add('animated');
            });
            this.observer?.unobserve(element);
          }
        });
      },
      { threshold: 0.3 }
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
