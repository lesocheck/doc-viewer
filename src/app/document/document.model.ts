export interface Page {
  number: number;
  imageUrl: string;
}

export interface DocumentData {
  name: string;
  pages: Page[];
}
