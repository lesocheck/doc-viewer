import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
} from '@angular/core';
import { AnnotationHost } from '../../annotation/annotation-host/annotation-host';
import { AnnotationStore } from '../../annotation/annotation-store';
import { Page } from '../document.model';

const BASE_WIDTH = 800;

@Component({
  selector: 'app-document-page',
  imports: [AnnotationHost],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './document-page.html',
  styleUrl: './document-page.scss',
})
export class DocumentPage {
  private readonly store = inject(AnnotationStore);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly page = input.required<Page>();
  readonly zoom = input.required<number>();

  readonly width = computed(() => BASE_WIDTH * this.zoom());
  readonly annotations = computed(() =>
    this.store.annotations().filter((a) => a.pageNumber === this.page().number),
  );

  // нужен прямоугольник именно .page (картинки), а не хоста с отступами —
  // по нему document-viewer считает, в какую долю страницы ставить заметку
  rect(): DOMRect {
    const page = this.host.nativeElement.querySelector('.page') as HTMLElement;
    return page.getBoundingClientRect();
  }
}
