import { ViewportScroller } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PopupService } from 'src/app/services/popup.service';

@Component({
  selector: 'com-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  YEAR = new Date().getFullYear();


  constructor(
    public router: Router,
    private viewportScroller: ViewportScroller,
    private popupService: PopupService
  ) { }

  ngOnInit(): void {

  }

  redirect(page: any) {
    this.router.navigateByUrl(page).then(() => {
      // this.viewportScroller.scrollToPosition([0, 0]);
      
    });
  }

  Apply_job() {
    this.popupService.openPopup();
  }


}

