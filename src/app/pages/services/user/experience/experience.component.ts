import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss'],
})
export class ExperienceComponent implements OnInit, AfterViewInit {

  cards = [
    {
      title: 'User-Centered Design Approach',
      desc: 'Design every interaction around user needs to ensure clarity, efficiency, and ease of use.',
      icon: '../../../assets/images/icons/icon12.png',
    },
    {
      title: 'Data-Backed Design Decisions',
      desc: 'Leverage research and analytics to create experiences that are informed by real user behavior.',
      icon: '../../../assets/images/icons/icon11.png',
    },
    {
      title: 'Consistent Interaction Patterns',
      desc: 'Ensure seamless navigation and interaction across platforms for predictable, intuitive usage.',
      icon: '../../../assets/images/icons/icon13.png',
    },
    {
      title: 'Scalable Design Systems',
      desc: 'Build reusable design frameworks that maintain consistency and accelerate development.',
      icon: '../../../assets/images/icons/icon14.png',
    }
  ];

  services = [
    {
      number: '01',
      title: 'UI Design & Visual Systems',
      desc: 'Develop visually consistent and engaging interfaces.',
    },
    {
      number: '02',
      title: 'Usability Testing & Optimization',
      desc: 'Validate and refine experience through continuous testing.',
    },
    {
      number: '03',
      title: 'Design Systems & Components',
      desc: 'Build scalable design frameworks for consistency.',
    },
    {
      number: '04',
      title: 'Cross-Platform Experience Design',
      desc: 'Deliver unified experiences across web and mobile platforms.',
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
      value: 40,
      current: 0,
      suffix: '%',
      label: 'ReduIncrease in User Engagement'
    },
    {
      value: 35,
      current: 0,
      suffix: '%',
      label: 'Improvement in Task Completion Rates'
    },
    {
      value: 2,
      current: 0,
      suffix: 'X',
      label: 'Growth in User Retention'
    },
    {
      value: 50,
      current: 0,
      suffix: 'K',
      label: 'Reduction in User Friction'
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







