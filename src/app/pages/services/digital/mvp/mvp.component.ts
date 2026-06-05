import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-mvp',
  templateUrl: './mvp.component.html',
  styleUrls: ['./mvp.component.scss'],
})
export class MvpComponent implements OnInit, AfterViewInit {

  cards = [
    {
      title: 'Rapid Prototyping & Execution',
      desc: 'We quickly transform ideas into functional MVPs, enabling faster validation and early user engagement.',
      icon: '../../../assets/images/icons/icon12.png',
    },
    {
      title: 'Value-Driven Development',
      desc: 'We focus on delivering core features that provide maximum business impact with minimal complexity. ',
      icon: '../../../assets/images/icons/icon11.png',
    },
    {
      title: 'Scalable Architecture from Day One',
      desc: 'Build MVPs on robust foundations that seamlessly evolve into full-scale products.',
      icon: '../../../assets/images/icons/icon13.png',
    },
    {
      title: 'Business-Centric Product Thinking',
      desc: 'Ensure every MVP aligns with market needs, user expectations, and business goals.',
      icon: '../../../assets/images/icons/icon14.png',
    }
  ];

  services = [
    {
      number: '01',
      title: 'Product Discovery & Validation',
      desc: 'Define product vision, validate ideas, and identify key features.',
    },
    {
      number: '02',
      title: 'UX/UI Prototyping & Design',
      desc: 'Create intuitive, user-centric designs for early engagement.',
    },
    {
      number: '03',
      title: 'MVP Architecture & Development',
      desc: 'Build scalable, high-performance MVPs using modern technologies.',
    }, {
      number: '04',
      title: 'Cloud-Based Deployment',
      desc: 'Deploy MVPs on flexible and scalable cloud environments.',
    },
    {
      number: '05',
      title: 'User Testing & Feedback Integration ',
      desc: 'Continuously refine the product based on user insights.',
    }, {
      number: '06',
      title: 'Iterative Development & Enhancement',
      desc: 'Improve features and functionality through agile iterations.',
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
      value: 3,
      current: 0,
      suffix: 'X',
      label: 'Faster Time-to-Market'
    },
    {
      value: 70,
      current: 0,
      suffix: '%',
      label: 'Reduction in Development Risk'
    },
    {
      value: 50,
      current: 0,
      suffix: '%',
      label: 'Lower Initial Investment'
    },
    {
      value: 2,
      current: 0,
      suffix: 'X',
      label: 'Faster Feedback Cycles'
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







