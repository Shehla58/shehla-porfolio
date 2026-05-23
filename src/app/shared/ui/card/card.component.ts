import { Component, input } from '@angular/core';
import { cn } from '../../../../lib/utils';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `<div [class]="cardClass()"><ng-content /></div>`,
})
export class CardComponent {
  className = input('');
  hover = input(true);

  cardClass(): string {
    return cn(
      'rounded-xl border border-border/80 bg-card/90 text-card-foreground shadow-lg shadow-black/10 overflow-hidden',
      this.hover() &&
        'hover-lift group transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10',
      this.className()
    );
  }
}

@Component({
  selector: 'app-card-header',
  standalone: true,
  template: `<div class="flex flex-col space-y-1.5 p-5"><ng-content /></div>`,
})
export class CardHeaderComponent {}

@Component({
  selector: 'app-card-title',
  standalone: true,
  template: `<h3 class="text-base font-semibold leading-snug font-display"><ng-content /></h3>`,
})
export class CardTitleComponent {}

@Component({
  selector: 'app-card-description',
  standalone: true,
  template: `<div class="text-xs text-muted-foreground leading-snug mt-1"><ng-content /></div>`,
})
export class CardDescriptionComponent {}

@Component({
  selector: 'app-card-content',
  standalone: true,
  template: `<div class="p-5 pt-0"><ng-content /></div>`,
})
export class CardContentComponent {}
