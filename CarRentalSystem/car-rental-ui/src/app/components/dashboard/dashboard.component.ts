import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CarService } from '../../services/car.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  authService = inject(AuthService);
  carService = inject(CarService);
  bookingService = inject(BookingService);

  stats = { cars: 0, bookings: 0 };

  ngOnInit() {
    this.carService.getCars().subscribe(cars => this.stats.cars = cars.length);
    if (this.authService.isLoggedIn()) {
      this.bookingService.getBookings().subscribe(bookings => this.stats.bookings = bookings.length);
    }
  }
}
