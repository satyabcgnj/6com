import { AfterViewInit, Component, OnInit } from '@angular/core';
import gsap from 'gsap';
import SplitText from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


gsap.registerPlugin(
  SplitText,
  ScrollTrigger
);

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit {
  title = 'Archer Technology Advisors';

  constructor() {


  }

  ngOnInit(): void { }

  ngAfterViewInit(): void {
    this.textReveal();
  }

  textReveal() {
    gsap.utils.toArray('.animate').forEach((el: any) => {
      gsap.from(el, {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        }
      });
    });
  }

}
