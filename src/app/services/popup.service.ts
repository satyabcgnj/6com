import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PopupService {

  popupTrigger = new Subject<boolean>();

  openPopup() {
    this.popupTrigger.next(true);
  }

}