import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private baseUrl = 'http://localhost:8080/api/bookings';

  constructor(private http: HttpClient) {}

  getAllBookings() {
    return this.http.get<any[]>(this.baseUrl);
  }

  createBooking(booking: any) {
    return this.http.post(this.baseUrl, booking);
  }
}
