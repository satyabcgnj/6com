import { AfterViewInit, Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-testmonial-form',
  templateUrl: './testmonial-form.component.html',
  styleUrls: ['./testmonial-form.component.scss'],
})
export class TestmonialFormComponent implements OnInit {

  activeIndex = 0;
  intervalId: any;

  cardWidth = 360;
  gap = 30;

  testimonials = [
    {
      text: "“6COM didn't just build us a mobile app; they built a scalable business tool. Their understanding of enterprise-level UX and backend security allowed us to launch with full confidence. They are more than a vendor; they are a strategic asset.”",
      name: 'Global Logistics Firm',
      role: 'Chief Technology Officer',
      img: '../../../../assets/images/home/client_1.png',
      rating: 4
    },
    {
      text: "“The IT Staffing services at 6COM are exceptional. They bypassed the standard recruitment noise and provided us with three senior developers who were productive from day one. Their vetting process is clearly superior to anything else we've used.”",
      name: 'Fintech Solutions',
      role: 'Director of Engineering',
      img: '../../../../assets/images/home/client_4.png',
      rating: 4
    },
    {
      text: '“The branding and digital marketing strategy 6COM implemented transformed our market position. We moved from a generic look to a high-end, minimalist corporate identity that has significantly increased our conversion rates with enterprise clients.”',
      name: 'Healthcare Group',
      role: 'VP of Operations',
      img: '../../../../assets/images/home/client_5.png',
      rating: 4
    },
    {
      text: "“6COM didn't just build us a mobile app; they built a scalable business tool. Their understanding of enterprise-level UX and backend security allowed us to launch with full confidence. They are more than a vendor; they are a strategic asset.”",
      name: 'Global Logistics Firm',
      role: 'Chief Technology Officer',
      img: '../../../../assets/images/home/client_6.png',
      rating: 4
    },
    {
      text: "“The IT Staffing services at 6COM are exceptional. They bypassed the standard recruitment noise and provided us with three senior developers who were productive from day one. Their vetting process is clearly superior to anything else we've used.”",
      name: 'Fintech Solutions',
      role: 'Director of Engineering',
      img: '../../../../assets/images/home/client_2.png',
      rating: 4
    },
    {
      text: '“The branding and digital marketing strategy 6COM implemented transformed our market position. We moved from a generic look to a high-end, minimalist corporate identity that has significantly increased our conversion rates with enterprise clients.”',
      name: 'Healthcare Group',
      role: 'VP of Operations',
      img: '../../../../assets/images/home/client_3.png',
      rating: 4
    }
  ];

  constructor() {

  }

  ngOnInit() {
    this.startAuto();
  }

  next() {
    this.activeIndex =
      (this.activeIndex + 1) % this.testimonials.length;
  }

  prev() {
    this.activeIndex =
      (this.activeIndex - 1 + this.testimonials.length) %
      this.testimonials.length;
  }

  startAuto() {
    this.intervalId = setInterval(() => {
      this.next();
    }, 3000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
}





