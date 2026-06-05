import {
  Component,
  AfterViewInit,
  ViewChild,
  ElementRef
} from '@angular/core';
import { Router } from '@angular/router';

import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-case-studies-form',
  templateUrl: './case-studies-form.component.html',
  styleUrls: ['./case-studies-form.component.scss'],
})
export class CaseStudiesFormComponent implements AfterViewInit {
  @ViewChild('zoomTitle') zoomTitle!: ElementRef;
  @ViewChild('caseSection') caseSection!: ElementRef;


  caseStudies = [
    {
      title: 'How a SaaS Company Scaled from MVP to Multi-Tenant Platform Supporting 1M+ Users',
      image: 'assets/images/services/27.jpg',
      size: 'small',
      tags: ['Consulting', 'Business']
    },
    {
      title: 'Eliminating Operational Bottlenecks: Automating Business Workflows to Achieve 3X Faster Execution',
      image: 'assets/images/services/19.jpeg',
      size: 'large',
      tags: ['Consulting', 'Business']
    },
    {
      title: 'Extending Engineering Capabilities: Delivering 2X Faster Development with Dedicated Teams',
      image: 'assets/images/services/43.jpg',
      size: 'large',
      tags: ['Consulting', 'Business']
    },
    {
      title: 'Business revampBuilding a Scalable Digital Roadmap: Aligning Technology Investments with Business Growth',
      image: 'assets/images/services/45.jpg',
      size: 'small',
      tags: ['Consulting', 'Business']
    }
  ];

  constructor(public router: Router) {

  }

  ngAfterViewInit(): void {

 if (window.innerWidth > 575) {
    gsap.from('.card_one', {
      opacity: 0,
      y: 100,
      duration: 1.2,
      stagger: 0.15,
      ease: 'power3.out'
    });

      gsap.to(this.zoomTitle.nativeElement, {
        scale: 2,
        y: -100,
        opacity: 0,
        ease: 'none',

        scrollTrigger: {
          trigger: this.caseSection.nativeElement,
          start: 'top center',
          end: '+=1600',
          scrub: true,
          pin: this.zoomTitle.nativeElement,
          pinSpacing: false,
        }
      });
    }

    gsap.from('.grid_one', {
      y: 30,
      opacity: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: this.caseSection.nativeElement,
        start: 'top top',
        end: '+=1500',
        scrub: true
      }
    });

  }


  learn_more(path: any) {
    this.router.navigateByUrl(`/blog-details/${path}`)
  }

}





