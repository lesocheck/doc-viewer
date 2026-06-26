import { Injectable, signal } from '@angular/core';
import { Annotation, Position } from './annotation.model';

@Injectable()
export class AnnotationStore {
  private readonly _annotations = signal<Annotation[]>([]);
  private nextId = 0;

  readonly annotations = this._annotations.asReadonly();

  createId(): string {
    return `a${++this.nextId}`;
  }

  add(annotation: Annotation): void {
    this._annotations.update((list) => [...list, annotation]);
  }

  update(id: string, patch: Partial<Annotation>): void {
    this._annotations.update((list) =>
      list.map((a) => (a.id === id ? ({ ...a, ...patch } as Annotation) : a)),
    );
  }

  move(id: string, position: Position): void {
    this.update(id, { position });
  }

  remove(id: string): void {
    this._annotations.update((list) => list.filter((a) => a.id !== id));
  }

  snapshot(): Annotation[] {
    return this._annotations();
  }
}
