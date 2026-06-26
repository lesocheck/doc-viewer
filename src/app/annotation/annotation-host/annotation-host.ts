import { NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
} from '@angular/core';
import { getAnnotationDefinition } from '../annotation-registry';
import { Annotation } from '../annotation.model';
import { AnnotationStore } from '../annotation-store';
import { limit } from '../../shared/limit';

@Component({
  selector: 'app-annotation-host',
  imports: [NgComponentOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'host',
    '[style.left.%]': 'annotation().position.x * 100',
    '[style.top.%]': 'annotation().position.y * 100',
    '(pointerdown)': 'startDrag($event)',
  },
  templateUrl: './annotation-host.html',
  styleUrl: './annotation-host.scss',
})
export class AnnotationHost {
  private readonly store = inject(AnnotationStore);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly annotation = input.required<Annotation>();

  readonly content = computed(() => getAnnotationDefinition(this.annotation().type).content);
  readonly contentInputs = computed(() => ({ annotation: this.annotation() }));

  remove(): void {
    this.store.remove(this.annotation().id);
  }

  startDrag(event: PointerEvent): void {
    event.preventDefault();
    const host = this.element.nativeElement;
    const page = host.offsetParent as HTMLElement | null;
    if (!page) {
      return;
    }

    const pageRect = page.getBoundingClientRect();
    const hostRect = host.getBoundingClientRect();

    // запоминаем, за какую точку внутри заметки взялись
    const grabX = event.clientX - hostRect.left;
    const grabY = event.clientY - hostRect.top;

    const onMove = (e: PointerEvent) => {
      const x = (e.clientX - grabX - pageRect.left) / pageRect.width;
      const y = (e.clientY - grabY - pageRect.top) / pageRect.height;
      this.store.move(this.annotation().id, { x: limit(x, 0, 1), y: limit(y, 0, 1) });
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }
}
