import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Room } from '../../models/room';

@Component({
  selector: 'app-room-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './room-card.component.html',
  styleUrl: './room-card.component.css'
})
export class RoomCardComponent {
  @Input() room!: Room; // Expect a Room object from parent
  @Output() book = new EventEmitter<number>(); // Tell parent "User clicked Book!"

  onBookClick() {
    this.book.emit(this.room.id);
  }
}
