export interface Position {
  x: number;
  y: number;
}

export type AnnotationType = 'text';

interface AnnotationBase {
  id: string;
  type: AnnotationType;
  pageNumber: number;
  position: Position;
}

export interface TextAnnotation extends AnnotationBase {
  type: 'text';
  text: string;
}

// пока тип один
// добавить ImageAnnotation | ... потом можно без переписывания стора и хоста
export type Annotation = TextAnnotation;
