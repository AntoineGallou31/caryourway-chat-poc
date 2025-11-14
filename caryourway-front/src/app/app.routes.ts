import { Routes } from '@angular/router';
import {HomeComponent} from './components/home/home.component';
import {ClientPageComponent} from './components/client-page/client-page.component';
import {CommercialPageComponent} from './components/commercial-page/commercial-page.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'client', component: ClientPageComponent },
  { path: 'commercial', component: CommercialPageComponent },
  { path: '**', redirectTo: '' }
];
