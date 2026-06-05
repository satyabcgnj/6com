import {
  Component,
  AfterViewInit,
  ViewChild,
  ElementRef
} from '@angular/core';

import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-careers',
  templateUrl: './careers.component.html',
  styleUrls: ['./careers.component.scss'],
})
export class CareersComponent implements AfterViewInit {

  @ViewChild('zoomTitle') zoomTitle!: ElementRef;
  @ViewChild('caseSection') caseSection!: ElementRef;

  caseStudies = [
    {
      title: 'Market expansion',
      year: '2023',
      image: 'https://ex-coders.com/html/brevon/assets/img/home-5/project/project-01.jpg',
      size: 'small',
      tags: ['Consulting', 'Business']
    },
    {
      title: 'Leadership boost',
      year: '2025',
      image: 'https://ex-coders.com/html/brevon/assets/img/home-5/project/project-02.jpg',
      size: 'large',
      tags: ['Consulting', 'Business']
    },
    {
      title: 'Profit optimization',
      year: '2025',
      image: 'https://ex-coders.com/html/brevon/assets/img/home-5/project/project-03.jpg',
      size: 'large',
      tags: ['Consulting', 'Business']
    },
    {
      title: 'Business revamp',
      year: '2025',
      image: 'https://ex-coders.com/html/brevon/assets/img/home-5/project/project-04.jpg',
      size: 'small',
      tags: ['Consulting', 'Business']
    }
  ];

  ngAfterViewInit(): void {

    // CARD ANIMATION
    gsap.from('.card', {
      opacity: 0,
      y: 100,
      duration: 1.2,
      stagger: 0.15,
      ease: 'power3.out'
    });

    // TITLE MOVE + ZOOM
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

    // GRID SCROLL EFFECT
    gsap.from('.grid', {
      y: 50,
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
}