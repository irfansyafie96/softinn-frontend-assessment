import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Room } from '../../models/room';
import { RoomService } from '../../services/room.service';
import { ToastService } from '../../services/toast.service';
import { BookingModalComponent } from '../booking-modal/booking-modal';
import { RoomCardComponent } from '../room-card/room-card.component';

@Component({
  selector: 'app-room-list',
  standalone: true,
  imports: [CommonModule, BookingModalComponent, RoomCardComponent],
  templateUrl: './room-list.html',
  styleUrl: './room-list.css',
})
export class RoomListComponent implements OnInit {
  rooms: Room[] = []; 
  allRooms: Room[] = []; 
  selectedRoomId: number | null = null;
  filterType: string = 'All'; 

  @ViewChild(BookingModalComponent) bookingModal!: BookingModalComponent;

  constructor(
    private roomService: RoomService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.loadRooms();
  }

  loadRooms(): void {
    this.roomService.getRooms().subscribe((data) => {
      this.allRooms = data; 
      this.applyFilter();   
    });
  }

  setFilter(type: string): void {
    this.filterType = type;
    this.applyFilter();
  }

  applyFilter(): void {
    if (this.filterType === 'All') {
      this.rooms = [...this.allRooms];
    } else {
      this.rooms = this.allRooms.filter(room => room.type === this.filterType);
    }
  }

  onBookRoom(id: number): void {
    this.selectedRoomId = id;
    this.bookingModal.open();
  }

  // New Reset Handler
  onReset(): void {
    if (confirm('Are you sure you want to reset all bookings?')) {
      this.roomService.resetRooms().subscribe((data) => {
        this.allRooms = data;
        this.applyFilter();
        this.toastService.show('All bookings have been reset.', 'info');
      });
    }
  }

  handleBooking(bookingData: any): void {
    this.roomService.bookRoom(bookingData.roomId).subscribe((success) => {
      if (success) {
        this.toastService.show(
          `Successfully booked room for ${bookingData.guestName}!`,
          'success'
        );
        this.loadRooms(); 
      } else {
        this.toastService.show(
          `Failed to book room. It might be already taken.`,
          'error'
        );
      }
    });
  }
}
