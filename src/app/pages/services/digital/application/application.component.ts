import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-application',
  templateUrl: './application.component.html',
  styleUrls: ['./application.component.scss'],
})
export class ApplicationComponent implements OnInit, AfterViewInit {

  cards = [
    {
      title: 'Business-Driven Modernization',
      desc: 'We align modernization efforts with your business goals—ensuring every transformation initiative delivers measurable value and competitive advantage.',
      icon: '../../../assets/images/icons/icon12.png',
    },
    {
      title: 'Incremental, Risk-Free Transformation',
      desc: 'Our phased approach minimizes disruption by enabling gradual modernization, ensuring business continuity while evolving your systems.',
      icon: '../../../assets/images/icons/icon11.png',
    },
    {
      title: 'Cloud-First Engineering',
      desc: 'We leverage cloud-native architectures to build applications that are scalable, resilient, and optimized for performance',
      icon: '../../../assets/images/icons/icon13.png',
    },
    {
      title: 'Legacy to Microservices Evolution',
      desc: 'We transform monolithic applications into modular, microservices-based architectures that improve agility and speed of innovation.',
      icon: '../../../assets/images/icons/icon14.png',
    }
  ];

  services = [
    {
      number: '01',
      title: 'Legacy Modernization',
      desc: 'Evaluate your current systems to define modernization priorities and roadmap.',
    },
    {
      number: '02',
      title: 'Cloud Migration & Optimization',
      desc: 'Transition applications to cloud environments with enhanced performance and scalability. ',
    },
    {
      number: '03',
      title: 'DevOps & Automation Enablement ',
      desc: 'Implement CI/CD pipelines to accelerate delivery and ensure consistent quality. ',
    }, {
      number: '02',
      title: 'Application Management & Continuous Evolution',
      desc: 'Continuously optimize and enhance applications to align with evolving business needs.',
    }
  ];

  portfolioCards = [
    {
      year: '2025',
      title: 'How a SaaS Company Scaled from MVP to Multi-Tenant Platform Supporting 1M+ Users',
      image: 'assets/images/services/27.jpg'
    },
    {
      year: '2026',
      title: 'Modernizing Legacy Systems: From Monolith to Microservices with 60 Performance Gains ',
      image: 'assets/images/services/12.jpeg'
    },
    {
      year: '2026',
      title: 'Optimizing Cloud Infrastructure for a FinTech Firm: Reducing Costs by 40 While Improving Uptime',
      image: 'assets/images/services/48.jpg'
    }
  ];
  counters = [
    {
      value: 60,
      current: 0,
      suffix: '%',
      label: 'Faster Application Performance'
    },
    {
      value: 75,
      current: 0,
      suffix: '%',
      label: 'Reduction in Operational Costs'
    },
    {
      value: 40,
      current: 0,
      suffix: '%',
      label: 'Faster Release Cycles'
    },
    {
      value: 2,
      current: 0,
      suffix: 'X',
      label: 'Scalability Improvement'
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







