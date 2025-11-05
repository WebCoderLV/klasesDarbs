import { Routes } from '@angular/router';
import { Body } from './body/body';

export const routes: Routes = [
    { path: '', redirectTo: '/body', pathMatch: 'full' },
    { path: 'body', component: Body }
];
