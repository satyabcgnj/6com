import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-agile',
  templateUrl: './agile.component.html',
  styleUrls: ['./agile.component.scss'],
})
export class AgileComponent implements OnInit, AfterViewInit {

  cards = [
    {
      title: 'On-Demand Workforce Scaling',
      desc: 'Quickly ramp resources up or down based on project needs.',
      icon: '../../../assets/images/icons/icon12.png',
    },
    {
      title: 'Flexible Engagement Models',
      desc: 'Choose from contract, hybrid, or project-based staffing structures.',
      icon: '../../../assets/images/icons/icon11.png',
    },
    {
      title: 'Rapid Resource Allocation',
      desc: 'Deploy talent instantly to meet urgent business demands.',
      icon: '../../../assets/images/icons/icon13.png',
    },
    {
      title: 'Cost-Optimized Workforce Planning',
      desc: 'Balance cost, performance, and efficiency through optimized models.',
      icon: '../../../assets/images/icons/icon14.png',
    }
  ];

  services = [
    {
      number: '01',
      title: 'Agile Workforce Planning',
      desc: 'Design flexible workforce strategies that adapt to changing business needs and support continuous delivery.',
    },
    {
      number: '02',
      title: 'On-Demand Talent Deployment',
      desc: 'Quickly deploy skilled resources when needed to maintain momentum and meet project timelines.',
    },
    {
      number: '03',
      title: 'Project-Based Staffing Models',
      desc: 'Provide specialized talent aligned to specific project requirements, ensuring focused and efficient execution.',
    },
    {
      number: '04',
      title: 'Hybrid Workforce Solutions',
      desc: 'Combine remote and on-site teams to achieve optimal collaboration, flexibility, and operational efficiency.',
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
      value: 3,
      current: 0,
      suffix: 'X',
      label: 'Faster Workforce Scaling'
    },
    {
      value: 50,
      current: 0,
      suffix: '%',
      label: 'Reduction in Resource Gaps'
    },
    {
      value: 2,
      current: 0,
      suffix: 'X',
      label: 'Resource Utilization Efficiency'
    },
    {
      value: 60,
      current: 0,
      suffix: '%',
      label: 'Faster Response to Business Demands'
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







