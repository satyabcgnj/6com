import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-communication',
  templateUrl: './communication.component.html',
  styleUrls: ['./communication.component.scss'],
})
export class CommunicationComponent implements OnInit, AfterViewInit {

  cards = [
    {
      title: 'Omnichannel Communication Automation',
      desc: 'Automate communication across email, chat, SMS, and platforms for consistent, unified experiences.',
      icon: '../../../assets/images/icons/icon12.png',
    },
    {
      title: 'Real-Time Engagement Triggers',
      desc: 'Enable instant communication based on events and actions for faster and more relevant interactions.',
      icon: '../../../assets/images/icons/icon11.png',
    },
    {
      title: 'Context-Aware Messaging',
      desc: 'Deliver personalized communication using data insights to ensure higher engagement and relevance.',
      icon: '../../../assets/images/icons/icon13.png',
    },
    {
      title: 'Scalable Communication Frameworks',
      desc: 'Build systems that handle increasing communication demands while maintaining performance and consistency.',
      icon: '../../../assets/images/icons/icon14.png',
    }
  ];

  services = [
    {
      number: '01',
      title: 'Omnichannel Communication Automation',
      desc: 'Manage and automate communication across multiple platforms.',
    },
    {
      number: '02',
      title: 'Customer Communication Workflows',
      desc: 'Build structured communication journeys for engagement and retention.',
    },
    {
      number: '03',
      title: 'Internal Communication Automation',
      desc: 'Streamline team collaboration and information sharing.',
    },
    {
      number: '04',
      title: 'CRM & Platform Integration',
      desc: 'Connect communication systems with business applications.',
    }
  ];


  portfolioCards = [
    {
      year: '2025',
      title: 'Eliminating Operational Bottlenecks: Automating Business Workflows to Achieve 3X Faster Execution',
      image: 'assets/images/services/19.jpeg'
    },
    {
      year: '2026',
      title: 'Enabling Real-Time Customer Engagement: Automating Omnichannel Communication at Scale',
      image: 'assets/images/services/12.jpeg'
    },
    {
      year: '2026',
      title: 'Accelerating Employee Onboarding: Reducing Onboarding Time by 50 Through Automation',
      image: 'assets/images/services/03.jpeg'
    }
  ];

  counters = [
    {
      value: 3,
      current: 0,
      suffix: 'X',
      label: 'Faster Response Times'
    },
    {
      value: 50,
      current: 0,
      suffix: '%',
      label: 'Increase in Customer Engagement'
    },
    {
      value: 40,
      current: 0,
      suffix: '%',
      label: 'Reduction in Communication Delays'
    },
    {
      value: 60,
      current: 0,
      suffix: '%',
      label: 'Increase in Message Consistency'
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







