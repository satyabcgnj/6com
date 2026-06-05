import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-corporate',
  templateUrl: './corporate.component.html',
  styleUrls: ['./corporate.component.scss'],
})
export class CorporateComponent implements OnInit, AfterViewInit {

  cards = [
    {
      title: 'Insight-Driven Brand Positioning',
      desc: 'Develop positioning grounded in market research and competitive insights to ensure clear differentiation.',
      icon: '../../../assets/images/icons/icon12.png',
    },
    {
      title: 'Cohesive Brand Architecture',
      desc: 'Create structured brand systems that maintain consistency across products, services, and channels.',
      icon: '../../../assets/images/icons/icon11.png',
    },
    {
      title: 'Storytelling with Purpose',
      desc: 'Craft narratives that communicate your values and vision in a way that resonates with your audience.',
      icon: '../../../assets/images/icons/icon13.png',
    },
    {
      title: 'Cross-Channel Brand Consistency',
      desc: 'Ensure unified messaging and design across digital and physical touchpoints for strong brand recall.',
      icon: '../../../assets/images/icons/icon14.png',
    }
  ];

  services = [
    {
      number: '01',
      title: 'Brand Positioning & Strategy',
      desc: 'Define your unique value proposition and market positioning.',
    },
    {
      number: '02',
      title: 'Brand Architecture & Frameworks',
      desc: 'Structure brand hierarchies for clarity and scalability.',
    },
    {
      number: '03',
      title: 'Visual Identity Design',
      desc: 'Create logos, design systems, and visual assets aligned with your brand.',
    },
    {
      number: '04',
      title: 'Brand Guidelines & Governance',
      desc: 'Establish standards to ensure consistency across teams and platforms.',
    }
  ];

  portfolioCards = [
    {
      year: '2025',
      title: 'Repositioning a Growing Tech Brand: Building a Consistent Identity That Increased Market Recall by 45',
      image: 'assets/images/services/36.jpg'
    },
    {
      year: '2026',
      title: 'Redesigning Digital Journeys: Improving User Engagement and Reducing Drop-Off by 35',
      image: 'assets/images/services/03.jpeg'
    },
    {
      year: '2026',
      title: 'Building a Scalable Digital Roadmap: Aligning Technology Investments with Business Growth',
      image: 'assets/images/services/06.jpeg'
    }
  ];
  counters = [
    {
      value: 45,
      current: 0,
      suffix: '%',
      label: 'Increase in Brand Recall'
    },
    {
      value: 35,
      current: 0,
      suffix: '%',
      label: 'Higher Customer Trust Levels'
    },
    {
      value: 50,
      current: 0,
      suffix: '%',
      label: 'Consistency Across Channels'
    },
    {
      value: 60,
      current: 0,
      suffix: '%',
      label: 'Growth in Audience Engagement'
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







