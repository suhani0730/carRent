import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { CarService } from '../../services/car.service';
import { AuthService } from '../../services/auth.service';
import { BookingService } from '../../services/booking.service';
import { Car } from '../../models/models';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './car-list.component.html',
  styleUrl: './car-list.component.css'
})
export class CarListComponent implements OnInit {

  carService = inject(CarService);
  authService = inject(AuthService);
  bookingService = inject(BookingService);
  router = inject(Router);

  cars: Car[] = [];
  message = '';

  ngOnInit() {
    this.loadCars();
  }

  loadCars() {
    this.carService.getCars().subscribe(res => this.cars = res);
  }

  addCar() {
    this.router.navigate(['/cars/add']);
  }

  editCar(car: Car) {
    this.router.navigate(['/cars/edit', car.id]);
  }

  bookCar(car: Car) {

    if (!this.authService.isLoggedIn()) {
      alert('Please login to book a car.');
      return;
    }

    const request = {
      carId: car.id,
      startDate: new Date(),
      endDate: new Date()
    };

    this.bookingService.createBooking(request).subscribe({
      next: () => {
        alert('Booking request sent. Status: Pending Admin Approval');
        this.loadCars();
      },
      error: () => alert('Booking failed')
    });

  }

  deleteCar(id: number) {
    if (confirm('Are you sure?')) {
      this.carService.deleteCar(id).subscribe(() => this.loadCars());
    }
  }

}