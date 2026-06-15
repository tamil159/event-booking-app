import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './events.html',
  styleUrl: './events.css'
})
export class EventsComponent {

  constructor(private router: Router) {}

  bookTicket() {
    this.router.navigate(['/booking']);
  }

}