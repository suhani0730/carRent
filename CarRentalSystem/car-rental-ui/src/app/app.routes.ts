import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CarListComponent } from './components/car-list/car-list.component';
import { BookingListComponent } from './components/booking-list/booking-list.component';
import { CarFormComponent } from './components/car-form/car-form.component';
import { authGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'cars', component: CarListComponent, canActivate: [authGuard] },
  { path: 'cars/add', component: CarFormComponent, canActivate: [adminGuard] },
  { path: 'cars/edit/:id', component: CarFormComponent, canActivate: [adminGuard] },
  { path: 'bookings', component: BookingListComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'dashboard' }
];
