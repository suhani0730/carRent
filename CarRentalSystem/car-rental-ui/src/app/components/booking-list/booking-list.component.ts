import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../services/booking.service';
import { Booking } from '../../models/models';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-list.component.html',
  styleUrl: './booking-list.component.css'
})
export class BookingListComponent implements OnInit {
  bookingService = inject(BookingService);
  bookings: Booking[] = [];

  ngOnInit() {
    this.bookingService.getBookings().subscribe(res => this.bookings = res);
  }

  cancel(id: number) {
    if (confirm('Cancel this booking?')) {
      this.bookingService.cancelBooking(id).subscribe(() => this.ngOnInit());
    }
  }
}
