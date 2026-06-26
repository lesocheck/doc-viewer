import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { DocumentData } from './document.model';

@Injectable({ providedIn: 'root' })
export class DocumentApi {
  private readonly http = inject(HttpClient);

  getDocument(id: string): Observable<DocumentData> {
    return this.http.get<DocumentData>(`${id}.json`);
  }
}
