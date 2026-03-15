import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CarService } from '../../services/car.service';
import { AuthService } from '../../services/auth.service';
import { Car } from '../../models/models';

@Component({
  selector: 'app-car-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './car-form.component.html',
  styleUrl: './car-form.component.css'
})
export class CarFormComponent implements OnInit {
  carService = inject(CarService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  authService = inject(AuthService);

  car: Car = { id: 0, make: '', model: '', year: new Date().getFullYear(), pricePerDay: 0, isAvailable: true };
  isEdit = false;
  showSuccess = false; // Added for the new save logic

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.carService.getCar(id).subscribe(res => this.car = res);
    }
  }

  save() {
    if (this.isEdit) {
      this.carService.updateCar(this.car.id, this.car).subscribe(() => {
        this.router.navigate(['/cars']);
      });
    } else {
      this.carService.addCar(this.car).subscribe(() => {
        if (this.authService.isAdmin()) {
          this.router.navigate(['/cars']);
        } else {
          // Success message handled in HTML via showSuccess
          this.showSuccess = true;
          setTimeout(() => this.router.navigate(['/dashboard']), 3000);
        }
      });
    }
  }
}
