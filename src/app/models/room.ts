export interface Room {
  id: number;
  roomName: string;
  type: 'Single' | 'Double' | 'Suite';
  price: number;
  isAvailable: boolean;
  imageUrl?: string; // Optional image URL
}
