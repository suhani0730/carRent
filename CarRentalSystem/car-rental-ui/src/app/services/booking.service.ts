import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Booking } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5258/api/Bookings';

  getBookings() {
    return this.http.get<Booking[]>(this.apiUrl);
  }

  createBooking(bookingRequest: any) {
    return this.http.post(this.apiUrl, bookingRequest);
  }

  getPendingApprovals() {
    return this.http.get<any[]>(`${this.apiUrl}/pending-approval`);
  }

  approveBooking(id: number) {
    return this.http.put(`${this.apiUrl}/${id}/approve`, {});
  }

  rejectBooking(id: number) {
    return this.http.put(`${this.apiUrl}/${id}/reject`, {});
  }

  cancelBooking(id: number) {
    return this.http.put(`${this.apiUrl}/${id}/cancel`, {});
  }
}
