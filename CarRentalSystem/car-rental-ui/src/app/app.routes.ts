import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CarListComponent } from './components/car-list/car-list.component';
import { BookingListComponent } from './components/booking-list/booking-list.component';
import { CarFormComponent } from './components/car-form/car-form.component';
import { AdminApprovalsComponent } from './components/admin-approvals/admin-approvals.component';
import { AdminBookingsComponent } from './components/admin-bookings/admin-bookings.component';
import { authGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'cars', component: CarListComponent, canActivate: [authGuard] },
  { path: 'cars/add', component: CarFormComponent, canActivate: [authGuard, adminGuard] },
  { path: 'cars/edit/:id', component: CarFormComponent, canActivate: [authGuard, adminGuard] },
  { path: 'bookings', component: BookingListComponent, canActivate: [authGuard] },
  { path: 'admin/approvals', component: AdminApprovalsComponent, canActivate: [adminGuard] },
  { path: 'admin/bookings', component: AdminBookingsComponent, canActivate: [adminGuard] },
  { path: '**', redirectTo: 'dashboard' }
];
