import { Routes } from '@angular/router';
import { DocumentViewer } from './document/document-viewer/document-viewer';

export const routes: Routes = [{ path: 'viewer/view/:id', component: DocumentViewer }];
