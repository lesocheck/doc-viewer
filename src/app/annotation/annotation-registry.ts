import { Type } from '@angular/core';
import { Annotation, AnnotationType, Position } from './annotation.model';
import { TextAnnotationContent } from './text-annotation/text-annotation';

export interface AnnotationDefinition {
  type: AnnotationType;
  label: string;
  content: Type<unknown>;
  create(id: string, pageNumber: number, position: Position): Annotation;
}

export const ANNOTATION_DEFINITIONS: readonly AnnotationDefinition[] = [
  {
    type: 'text',
    label: 'Text',
    content: TextAnnotationContent,
    create: (id, pageNumber, position) => ({
      id,
      type: 'text',
      pageNumber,
      position,
      text: '',
    }),
  },
];

export function getAnnotationDefinition(type: AnnotationType): AnnotationDefinition {
  const definition = ANNOTATION_DEFINITIONS.find((d) => d.type === type);
  if (!definition) {
    throw new Error(`No annotation type registered for "${type}"`);
  }
  return definition;
}
