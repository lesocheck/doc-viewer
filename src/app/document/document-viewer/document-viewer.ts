import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { getAnnotationDefinition } from '../../annotation/annotation-registry';
import { AnnotationType, Position } from '../../annotation/annotation.model';
import { AnnotationStore } from '../../annotation/annotation-store';
import { DocumentData } from '../document.model';
import { DocumentApi } from '../document-api';
import { DocumentPage } from '../document-page/document-page';
import { ViewerToolbar } from '../viewer-toolbar/viewer-toolbar';
import { limit } from '../../shared/limit';

const ZOOM_STEP = 0.25;
const ZOOM_MIN = 0.25;
const ZOOM_MAX = 3;

@Component({
  selector: 'app-document-viewer',
  imports: [ViewerToolbar, DocumentPage],
  providers: [AnnotationStore],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './document-viewer.html',
  styleUrl: './document-viewer.scss',
})
export class DocumentViewer {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(DocumentApi);
  private readonly store = inject(AnnotationStore);

  private readonly scroller = viewChild.required<ElementRef<HTMLElement>>('scroller');
  private readonly pageViews = viewChildren(DocumentPage);

  readonly document = signal<DocumentData | null>(null);
  readonly zoom = signal(1);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.api
      .getDocument(id)
      .pipe(takeUntilDestroyed())
      .subscribe((doc) => this.document.set(doc));
  }

  zoomIn(): void {
    this.zoom.update((z) => Math.min(z + ZOOM_STEP, ZOOM_MAX));
  }

  zoomOut(): void {
    this.zoom.update((z) => Math.max(z - ZOOM_STEP, ZOOM_MIN));
  }

  addAnnotation(type: AnnotationType): void {
    const target = this.placeInView();
    if (!target) {
      return;
    }
    const definition = getAnnotationDefinition(type);
    const annotation = definition.create(this.store.createId(), target.pageNumber, target.position);
    this.store.add(annotation);
  }

  save(): void {
    // TODO: пока просто лог
    console.log('Info:', this.store.snapshot());
  }

  private placeInView(): { pageNumber: number; position: Position } | null {
    const views = this.pageViews();
    if (!views.length) {
      return null;
    }

    const viewport = this.scroller().nativeElement.getBoundingClientRect();
    const x = viewport.left + viewport.width / 2;
    const y = viewport.top + viewport.height / 2;

    // ищем страницу под центром вьюпорта; если центр попал в зазор между
    // страницами — берём первую видимую, в крайнем случае самую первую
    let target = views.find((view) => {
      const rect = view.rect();
      return y >= rect.top && y <= rect.bottom;
    });
    target ??= views.find((view) => {
      const rect = view.rect();
      return rect.bottom > viewport.top && rect.top < viewport.bottom;
    });
    target ??= views[0];

    const rect = target.rect();
    return {
      pageNumber: target.page().number,
      position: {
        x: limit((x - rect.left) / rect.width, 0, 1),
        y: limit((y - rect.top) / rect.height, 0, 1),
      },
    };
  }
}
