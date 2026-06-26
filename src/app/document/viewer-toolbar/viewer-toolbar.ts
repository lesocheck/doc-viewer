import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { ANNOTATION_DEFINITIONS } from '../../annotation/annotation-registry';
import { AnnotationType } from '../../annotation/annotation.model';

@Component({
  selector: 'app-viewer-toolbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './viewer-toolbar.html',
  styleUrl: './viewer-toolbar.scss',
})
export class ViewerToolbar {
  readonly title = input.required<string>();
  readonly zoom = input.required<number>();

  readonly zoomIn = output<void>();
  readonly zoomOut = output<void>();
  readonly add = output<AnnotationType>();
  readonly save = output<void>();

  readonly annotationTypes = ANNOTATION_DEFINITIONS;
  readonly zoomPercent = computed(() => `${Math.round(this.zoom() * 100)}%`);
}
