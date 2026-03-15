import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-admin-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-bookings.component.html',
  styleUrl: './admin-bookings.component.css'
})
export class AdminBookingsComponent implements OnInit {
  bookingService = inject(BookingService);
  pendingBookings: any[] = [];
  loading = true;

  ngOnInit() {
    this.loadPendingBookings();
  }

  loadPendingBookings() {
    this.loading = true;
    this.bookingService.getPendingApprovals().subscribe({
      next: (bookings) => {
        this.pendingBookings = bookings;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  approve(id: number) {
    if (confirm('Are you sure you want to approve this booking?')) {
      this.bookingService.approveBooking(id).subscribe(() => this.loadPendingBookings());
    }
  }

  reject(id: number) {
    if (confirm('Are you sure you want to reject this booking?')) {
      this.bookingService.rejectBooking(id).subscribe(() => this.loadPendingBookings());
    }
  }
}
