# Hotel Room Booking Engine

This project is a high-quality Hotel Room Booking Engine built as part of a technical assessment for a Junior Front-end Developer position. It demonstrates proficiency in modern Angular, clean architecture, and user-centric design.

## How to Run the Application

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd hotel-booking
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   ng serve
   ```

4. **Access the application:**
   Open your browser and navigate to `http://localhost:4200/`.

---

## Tech Stack

- **Framework:** Angular 17.3.12 (using Standalone Components)
- **Styling:** Bootstrap 5 (Customized utility classes)
- **State Management:** RxJS & LocalStorage
- **Language:** TypeScript (Strict mode)

---

## Architectural Decisions

### 1. Component-Based Architecture
The application is modularized to ensure the code is maintainable and scalable:
- **RoomListComponent:** Handles layout, orchestration, and filtering logic.
- **RoomCardComponent:** A pure presentational component for room display.
- **BookingModalComponent:** Centered form modal for capturing guest details.
- **ToastComponent:** A global, compact notification system.

### 2. Service-Oriented Persistence
- **RoomService:** Simulates a REST API with RxJS. I implemented LocalStorage Persistence to ensure that booking data remains intact after page refreshes.
- **ToastService:** Decoupled notification management using BehaviorSubject.

### 3. Modern Angular Features
- **New Control Flow:** Used @for, @if, and @empty for efficient template rendering.
- **ViewChild & Input/Output:** Demonstrated clean parent-child communication patterns.

---

## Key Features

- **Visual Room Grid:** High-quality images for each room type with responsive Bootstrap cards.
- **Smart Filtering:** Users can filter rooms by type (Single, Double, Suite) with a dynamic "No rooms found" state.
- **State Persistence:** All bookings are saved to the browser's local storage.
- **Reset Functionality:** A built-in "Reset Data" feature to restore the mock data to its original state for testing purposes.
- **Professional Notifications:** Custom-styled, compact toast notifications for feedback on bookings and system resets.

---

## Assessment Requirements Met

- [x] **Core:** Room listing, Booking Modal, Success Notifications.
- [x] **Bonus:** Reactive patterns, modular components, custom UI elements.
- [x] **Bonus:** Filtering by room type.
- [x] **Bonus:** LocalStorage persistence.
- [x] **UX:** Centered modals, responsive layout, and interactive states.