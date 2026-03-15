import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Car } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5258/api/Cars';

  getCars() {
    return this.http.get<Car[]>(this.apiUrl);
  }

  getCar(id: number) {
    return this.http.get<Car>(`${this.apiUrl}/${id}`);
  }

  addCar(car: Car) {
    return this.http.post<Car>(this.apiUrl, car);
  }

  updateCar(id: number, car: Car) {
    return this.http.put(`${this.apiUrl}/${id}`, car);
  }

  deleteCar(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getPendingCars() {
    return this.http.get<Car[]>(`${this.apiUrl}/pending`);
  }

  approveCar(id: number) {
    return this.http.post(`${this.apiUrl}/${id}/approve`, {});
  }

  rejectCar(id: number) {
    return this.http.post(`${this.apiUrl}/${id}/reject`, {});
  }

  getMyCars() {
    return this.http.get<Car[]>(`${this.apiUrl}/my-cars`);
  }
}
