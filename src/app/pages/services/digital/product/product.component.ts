import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit, AfterViewInit {

  cards = [
    {
      title: 'Platform-First Approach',
      desc: 'We move beyond standalone applications to design and build scalable platforms that support continuous innovation and evolving business models. ',
      icon: '../../../assets/images/icons/icon12.png',
    },
    {
      title: 'Built for Speed and Agility',
      desc: 'Our engineering practices enable rapid development, iterative releases, and faster go-to-market, helping you stay ahead of competition. ',
      icon: '../../../assets/images/icons/icon11.png',
    },
    {
      title: 'Cloud-Native by Design',
      desc: 'We architect products using modern cloud-native paradigms, ensuring flexibility, scalability, and seamless performance across environments.',
      icon: '../../../assets/images/icons/icon13.png',
    },
    {
      title: 'Embedded Intelligence',
      desc: 'By integrating data, analytics, and AI capabilities, we transform products into intelligent systems that adapt and improve over time. ',
      icon: '../../../assets/images/icons/icon14.png',
    }
  ];

  services = [
    {
      number: '01',
      title: 'Platform Engineering',
      desc: 'Build robust, modular platforms that support multi-tenant and ecosystem-driven models. ',
    },
    {
      number: '02',
      title: 'Cloud-Native Development',
      desc: 'Develop microservices-based, containerized applications optimized for cloud environments.',
    },
    {
      number: '03',
      title: 'DevOps & Continuous Delivery ',
      desc: 'Implement CI/CD pipelines to accelerate development and ensure quality releases.',
    }, {
      number: '02',
      title: 'Product Modernization',
      desc: 'Re-architect legacy products into modern, scalable, and future-ready platforms.',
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
      value: 50,
      current: 0,
      suffix: '%',
      label: 'Reduction in Development Costs'
    },
    {
      value: 99.9,
      current: 0,
      suffix: '%',
      label: 'Platform Reliability'
    },
    {
      value: 2,
      current: 0,
      suffix: 'X',
      label: 'Engineering Productivity'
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

  // ==================================

  learn_more(path: any) {
    this.router.navigateByUrl(`/blog-details/${path}`)
  }

  ngOnInit(): void {
  }

}







