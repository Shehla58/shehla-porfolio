import { Component, input, output } from '@angular/core';
import {
  TextSequenceComponent,
  TextSeqPart,
  TextSeqUnit,
  TextSeqVariant,
  isHeadingVariant,
} from '../text-sequence/text-sequence.component';

@Component({
  selector: 'app-step-text',
  standalone: true,
  imports: [TextSequenceComponent],
  template: `
    <app-text-sequence
      [parts]="parts()"
      [unit]="bodyUnit()"
      [headingUnit]="headingUnit()"
      [stepDelay]="stepDelay()"
      [headingStepDelay]="headingStepDelay()"
      [headingLinePause]="headingLinePause()"
      [paragraphLinePause]="paragraphLinePause()"
      [startDelay]="startDelay()"
      [onScroll]="onScroll()"
      [containerClass]="containerClass()"
      (sequenceComplete)="sequenceComplete.emit()"
    />
  `,
})
export class StepTextComponent {
  text = input.required<string>();
  variant = input<TextSeqVariant>('paragraph');
  block = input(true);
  unit = input<TextSeqUnit | undefined>(undefined);
  headingUnit = input<TextSeqUnit>('word');
  stepDelay = input(90);
  headingStepDelay = input(110);
  headingLinePause = input(220);
  paragraphLinePause = input(160);
  startDelay = input(0);
  onScroll = input(true);
  containerClass = input('');
  pauseAfter = input(0);

  readonly sequenceComplete = output<void>();

  bodyUnit(): TextSeqUnit {
    return this.unit() ?? 'word';
  }

  parts(): TextSeqPart[] {
    const resolvedUnit =
      this.unit() ?? (isHeadingVariant(this.variant()) ? this.headingUnit() : 'word');
    return [
      {
        text: this.text(),
        variant: this.variant(),
        block: this.block(),
        unit: resolvedUnit,
        pauseAfter: this.pauseAfter() || undefined,
      },
    ];
  }
}
