import { Component } from '@angular/core';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css']
})
export class BookingFormComponent {
  booking = { name: '', transportType: '', date: '' };

  constructor(private bookingService: BookingService) {}

  submitForm() {
    this.bookingService.createBooking(this.booking).subscribe();
  }
}