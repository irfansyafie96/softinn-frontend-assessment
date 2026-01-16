import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Room } from '../models/room';

@Injectable({
  providedIn: 'root'
})
export class RoomService {
  private readonly STORAGE_KEY = 'hotel_rooms_data';

  // Default mock data source
  private readonly DEFAULT_ROOMS: Room[] = [
    { 
      id: 1, 
      roomName: '101', 
      type: 'Single', 
      price: 100, 
      isAvailable: true,
      imageUrl: '/assets/images/single-room.jpg'
    },
    { 
      id: 2, 
      roomName: '102', 
      type: 'Double', 
      price: 150, 
      isAvailable: false,
      imageUrl: '/assets/images/double-room.webp'
    },
    { 
      id: 3, 
      roomName: '103', 
      type: 'Suite', 
      price: 250, 
      isAvailable: true,
      imageUrl: '/assets/images/suite-room.jpg'
    },
    { 
      id: 4, 
      roomName: '201', 
      type: 'Single', 
      price: 100, 
      isAvailable: true,
      imageUrl: '/assets/images/single-room.jpg'
    },
    { 
      id: 5, 
      roomName: '202', 
      type: 'Double', 
      price: 150, 
      isAvailable: true,
      imageUrl: '/assets/images/double-room.webp'
    },
  ];

  private rooms: Room[] = [];

  constructor() { 
    this.loadFromStorage();
  }

  getRooms(): Observable<Room[]> {
    return of(this.rooms);
  }

  bookRoom(roomId: number): Observable<boolean> {
    const room = this.rooms.find(r => r.id === roomId);
    if (room && room.isAvailable) {
      room.isAvailable = false;
      this.saveToStorage();
      return of(true);
    }
    return of(false);
  }

  // New method to reset data
  resetRooms(): Observable<Room[]> {
    // Deep copy default rooms to avoid reference issues
    this.rooms = JSON.parse(JSON.stringify(this.DEFAULT_ROOMS));
    this.saveToStorage();
    return of(this.rooms);
  }

  private loadFromStorage() {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      this.rooms = JSON.parse(data);
    } else {
      // Initialize with default data
      this.rooms = JSON.parse(JSON.stringify(this.DEFAULT_ROOMS));
      this.saveToStorage();
    }
  }

  private saveToStorage() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.rooms));
  }
}