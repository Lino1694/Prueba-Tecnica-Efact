import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { DocumentViewer } from './components/document-viewer/document-viewer';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'documents', component: DocumentViewer }
];
