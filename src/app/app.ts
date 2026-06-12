import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  from = '';
  to = '';
  journeyDate = '';
  passengerName = '';
  selectedSeat = '';

  selectSeat(seat: string) {
    this.selectedSeat = seat;
  }

  bookTicket() {
    if (
      !this.from ||
      !this.to ||
      !this.journeyDate ||
      !this.passengerName ||
      !this.selectedSeat
    ) {
      alert('Fill all details');
      return;
    }

    alert(
      '🎫 BUS TICKET CONFIRMED\n\n' +
      'Passenger: ' + this.passengerName +
      '\nFrom: ' + this.from +
      '\nTo: ' + this.to +
      '\nDate: ' + this.journeyDate +
      '\nSeat: ' + this.selectedSeat +
      '\nBus: Parveen Travels' +
      '\nPrice: ₹850'
    );
  }
}