import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-strategic',
  templateUrl: './strategic.component.html',
  styleUrls: ['./strategic.component.scss'],
})
export class StrategicComponent implements OnInit, AfterViewInit {

  cards = [
    {
      title: 'Business-Aligned Talent Planning',
      desc: 'Connect hiring strategies directly with business goals for measurable impact.',
      icon: '../../../assets/images/icons/icon12.png',
    },
    {
      title: 'Predictive Workforce Planning',
      desc: 'Anticipate future skill requirements to stay ahead of demand.',
      icon: '../../../assets/images/icons/icon11.png',
    },
    {
      title: 'Fast-Track Talent Deployment',
      desc: 'Reduce hiring cycles without compromising candidate quality.',
      icon: '../../../assets/images/icons/icon13.png',
    },
    {
      title: 'Outcome-Focused Engagement',
      desc: 'Ensure every hire contributes to tangible delivery and business success.',
      icon: '../../../assets/images/icons/icon14.png',
    }
  ];

  services = [
    {
      number: '01',
      title: 'Workforce Strategy & Planning',
      desc: 'Align workforce plans with business goals to ensure the right talent is in place for consistent delivery and growth.',
    },
    {
      number: '02',
      title: 'Skill Gap Analysis',
      desc: 'Evaluate existing capabilities to identify critical gaps and enable targeted hiring or upskilling initiatives.',
    },
    {
      number: '03',
      title: 'Contract & Permanent Staffing',
      desc: 'Deliver flexible staffing solutions with both short-term expertise and long-term talent to meet evolving needs.',
    },
    {
      number: '04',
      title: 'Leadership & Critical Role Hiring',
      desc: 'Identify and onboard experienced leaders and specialists who drive key initiatives and business outcomes.',
    }
  ];

  portfolioCards = [
    {
      year: '2025',
      title: 'Closing Critical Skill Gaps: Building a High-Impact Tech Team in 50 Less Time',
      image: 'assets/images/services/41.JPG'
    },
    {
      year: '2026',
      title: 'Extending Engineering Capabilities: Delivering 2X Faster Development with Dedicated Teams',
      image: 'assets/images/services/43.jpg'
    },
    {
      year: '2026',
      title: 'Adapting to Rapid Growth: Scaling Teams 3X Faster with Flexible Workforce Models',
      image: 'assets/images/services/45.jpg'
    }
  ];

  counters = [
    {
      value: 50,
      current: 0,
      suffix: '%',
      label: 'Faster Talent Acquisition'
    },
    {
      value: 2,
      current: 0,
      suffix: 'X',
      label: 'Improvement in Role Fit Accuracy'
    },
    {
      value: 40,
      current: 0,
      suffix: '%',
      label: 'Reduction in Hiring Costs'
    },
    {
      value: 3,
      current: 0,
      suffix: 'X',
      label: 'Hiring Efficiency Across Projects'
    }
  ];

  tabs = [
    { label: 'Future Ready', id: 'foundation' },
    { label: 'Key Differentiators', id: 'features' },
    { label: 'Performance Metrics', id: 'about' },
    { label: 'Capabilities', id: 'services' },
    { label: 'Client Spotlights', id: 'portfolio' }
  ];
  activeIndex = 0;

  constructor(
    public router: Router
  ) {

  }



  ngAfterViewInit(): void {
    this.Right_to_left_scrolling();
    this.counting();
    this.card_animation();
  }

  // *\--------------------------------------\*
  @ViewChild('counterSection')
  counterSection!: ElementRef;
  counterStarted = false;
  counting(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.counterStarted) {
            this.counterStarted = true;
            this.startCounterAnimation();
          }
        });
      },
      {
        threshold: 0.4
      }
    );
    observer.observe(this.counterSection.nativeElement);
  }

  startCounterAnimation(): void {
    this.counters.forEach((item) => {
      let start = 0;
      const duration = 2000;
      const increment = item.value / (duration / 16);
      const counter = setInterval(() => {
        start += increment;
        if (start >= item.value) {
          start = item.value;
          clearInterval(counter);
        }
        item.current = Math.floor(start);
      }, 16);
    });
  }

  // ==================================================================

  @ViewChildren('portfolioCard')
  portfolioCardsRef!: QueryList<ElementRef>;

  Right_to_left_scrolling(): void {
    const cards = this.portfolioCardsRef.toArray();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            const index = cards.findIndex(
              card => card.nativeElement === element
            );
            // smoother stagger reveal
            setTimeout(() => {
              requestAnimationFrame(() => {
                element.classList.add('active');
              });
            }, index * 180);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
      }
    );
    cards.forEach((card) => {
      observer.observe(card.nativeElement);
    });
  }

  // ======================================

  @ViewChild('featureSection')
  featureSection!: ElementRef;
  card_animation(): void {

    const observer = new IntersectionObserver(
      (entries, observerRef) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observerRef.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.6
      }
    );

    observer.observe(this.featureSection.nativeElement);
  }

  // ====================================================

  scrollToSection(id: string, index: number) {
    this.activeIndex = index;
    const section = document.getElementById(id);
    if (!section) return;
    window.scrollTo({
      top: section.offsetTop - 160,
      behavior: 'smooth'
    });
  }

  @HostListener('window:scroll')
  onScroll() {
    const scroll = window.scrollY + 200;
    this.tabs.forEach((tab, i) => {
      const section = document.getElementById(tab.id);
      if (
        section &&
        scroll >= section.offsetTop &&
        scroll < section.offsetTop + section.offsetHeight
      ) {
        this.activeIndex = i;
      }
    });
  }
  // =======================================================================
  ngOnInit(): void {
  }

  learn_more(path: any) {
    this.router.navigateByUrl(`/blog-details/${path}`)
  }

}







