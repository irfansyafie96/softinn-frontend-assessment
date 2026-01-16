import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

declare var bootstrap: any;

@Component({
  selector: 'app-booking-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-modal.html',
  styleUrl: './booking-modal.css',
})
export class BookingModalComponent {
  @Input() roomId: number | null = null;
  @Output() bookingConfirmed = new EventEmitter<any>();

  guestName: string = '';
  checkInDate: string = '';
  checkOutDate: string = '';

  private modalInstance: any;

  open() {
    const modalElement = document.getElementById('bookingModal');
    if (modalElement) {
      this.modalInstance = new bootstrap.Modal(modalElement);
      this.modalInstance.show();
    }
  }

  close() {
    if (this.modalInstance) {
      this.modalInstance.hide();
    }
  }

  onSubmit() {
    if (this.guestName && this.checkInDate && this.checkOutDate) {
      const bookingData = {
        roomId: this.roomId,
        guestName: this.guestName,
        checkIn: this.checkInDate,
        checkOut: this.checkOutDate
      };
      
      this.bookingConfirmed.emit(bookingData);
      this.close();
      this.resetForm();
    }
  }

  resetForm() {
    this.guestName = '';
    this.checkInDate = '';
    this.checkOutDate = '';
  }
}