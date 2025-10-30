import { Routes } from '@angular/router';
import { SignupComponent } from './pages/signup/signup.component';
import {SignupSignalsComponent} from './pages/signup-signals/signup-signals.component';

export const routes: Routes = [
  { path: '', redirectTo: '/signup', pathMatch: 'full' },
  { path: 'signup', component: SignupComponent },
  { path: 'signup-signals', component: SignupSignalsComponent },
];
