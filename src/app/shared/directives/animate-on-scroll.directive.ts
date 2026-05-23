import {
  Directive,
  ElementRef,
  inject,
  input,
  OnDestroy,
  OnInit,
} from '@angular/core';

type ScrollAnimation =
  | 'fade-in-up'
  | 'fade-in'
  | 'slide-in-right'
  | 'slide-in-left'
  | 'scale-in'
  | 'blur-up';

@Directive({
  selector: '[appAnimateOnScroll]',
  standalone: true,
})
export class AnimateOnScrollDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  animation = input<ScrollAnimation>('fade-in-up');
  delay = input(0);

  private readonly hiddenTransforms: Record<ScrollAnimation, string> = {
    'fade-in-up': 'translateY(20px)',
    'fade-in': 'none',
    'slide-in-right': 'translateX(24px)',
    'slide-in-left': 'translateX(-24px)',
    'scale-in': 'scale(0.94)',
    'blur-up': 'translateY(24px)',
  };

  private readonly hiddenFilters: Record<ScrollAnimation, string> = {
    'fade-in-up': 'blur(0)',
    'fade-in': 'blur(0)',
    'slide-in-right': 'blur(0)',
    'slide-in-left': 'blur(0)',
    'scale-in': 'blur(0)',
    'blur-up': 'blur(10px)',
  };

  private readonly visibleAnimations: Record<ScrollAnimation, string> = {
    'fade-in-up': 'animate-fade-in-up',
    'fade-in': 'animate-fade-in',
    'slide-in-right': 'animate-slide-in-right',
    'slide-in-left': 'animate-slide-in-left',
    'scale-in': 'animate-scale-in',
    'blur-up': 'animate-blur-up',
  };

  ngOnInit(): void {
    const element = this.el.nativeElement;
    const anim = this.animation();

    element.style.opacity = '0';
    element.style.transform = this.hiddenTransforms[anim];
    element.style.filter = this.hiddenFilters[anim];
    element.style.transition =
      'opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), filter 0.5s ease';

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              element.style.opacity = '1';
              element.style.transform = 'none';
              element.style.filter = 'none';
              element.classList.add(this.visibleAnimations[anim]);
            }, this.delay());
            this.observer?.unobserve(element);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
