import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { TextAnnotation } from '../annotation.model';
import { AnnotationStore } from '../annotation-store';

@Component({
  selector: 'app-text-annotation',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-annotation.html',
  styleUrl: './text-annotation.scss',
})
export class TextAnnotationContent {
  private readonly store = inject(AnnotationStore);

  readonly annotation = input.required<TextAnnotation>();

  onInput(event: Event): void {
    const text = (event.target as HTMLTextAreaElement).value;
    this.store.update(this.annotation().id, { text });
  }
}
