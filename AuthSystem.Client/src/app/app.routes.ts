import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent }, 
  { path: '', redirectTo: '/login', pathMatch: 'full' }, // Redirect empty URL to login
  { path: '**', redirectTo: '/login' } // Send any broken links to login
];