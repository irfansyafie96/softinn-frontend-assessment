import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ToastInfo {
  message: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  public toast$ = new BehaviorSubject<ToastInfo | null>(null);

  show(message: string, type: 'success' | 'error' | 'info' = 'success') {
    this.toast$.next({ message, type });
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
      this.toast$.next(null);
    }, 3000);
  }
}
