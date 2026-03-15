import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarService } from '../../services/car.service';
import { Car } from '../../models/models';

@Component({
  selector: 'app-admin-approvals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-approvals.component.html',
  styleUrl: './admin-approvals.component.css'
})
export class AdminApprovalsComponent implements OnInit {
  carService = inject(CarService);
  pendingCars: Car[] = [];
  loading = true;

  ngOnInit() {
    this.loadPendingCars();
  }

  loadPendingCars() {
    this.loading = true;
    this.carService.getPendingCars().subscribe({
      next: (cars) => {
        this.pendingCars = cars;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  approve(id: number) {
    this.carService.approveCar(id).subscribe(() => this.loadPendingCars());
  }

  reject(id: number) {
    this.carService.rejectCar(id).subscribe(() => this.loadPendingCars());
  }
}
