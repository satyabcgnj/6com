import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-contactus',
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.scss'],
})
export class ContactusComponent implements OnInit {

    cards = [
    
    {
      title: 'Contact Number',
      desc: '(201) 905 1126',
      icon: '<i class="fa-solid fa-phone"></i>',
    },
    {
      title: 'Email Address',
      desc: 'info@6com.us',
      icon: '<i class="fa-solid fa-envelope"></i>',
    },
    {
      title: 'Our Address',
      desc: '15 Corporate Pl S, Suite 210, Piscataway, NJ - 08854',
      icon: '<i class="fa-regular fa-map"></i>',
    }
  ];
  
  constructor() {

  }

  ngOnInit(): void {

  }

}









