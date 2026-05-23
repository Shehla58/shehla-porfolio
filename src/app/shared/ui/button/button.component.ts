import { Component, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'btn-shine bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90 hover:shadow-primary/50 hover:scale-[1.02] active:scale-[0.98]',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        outline:
          'border border-border/80 bg-card/30 backdrop-blur-sm hover:bg-secondary hover:text-secondary-foreground hover:border-primary/40 hover:scale-[1.02]',
        ghost: 'hover:bg-secondary hover:text-secondary-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-9 rounded-md px-4 text-sm',
        lg: 'h-11 rounded-md px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

type ButtonVariants = VariantProps<typeof buttonVariants>;

@Component({
  selector: 'app-button',
  standalone: true,
  template: `
    @if (href()) {
      <a
        [href]="href()"
        [class]="classes()"
        [attr.target]="external() ? '_blank' : null"
        [attr.rel]="external() ? 'noopener noreferrer' : null"
      >
        <ng-content />
      </a>
    } @else {
      <button [type]="type()" [class]="classes()" [disabled]="disabled()">
        <ng-content />
      </button>
    }
  `,
})
export class ButtonComponent {
  variant = input<NonNullable<ButtonVariants['variant']>>('default');
  size = input<NonNullable<ButtonVariants['size']>>('default');
  href = input<string | undefined>();
  external = input(false);
  type = input<'button' | 'submit'>('button');
  disabled = input(false);
  className = input('');

  classes(): string {
    return cn(
      buttonVariants({ variant: this.variant(), size: this.size() }),
      this.className()
    );
  }
}
