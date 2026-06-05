import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-lead',
  templateUrl: './lead.component.html',
  styleUrls: ['./lead.component.scss'],
})
export class LeadComponent implements OnInit, AfterViewInit {

  cards = [
    {
      title: 'Intelligent Lead Scoring & Prioritization',
      desc: 'Leverage data and behavioral insights to focus on high-value leads with the highest conversion potential.',
      icon: '../../../assets/images/icons/icon12.png',
    },
    {
      title: 'Real-Time Responses',
      desc: 'Engage leads instantly with automated responses and workflows that accelerate decision-making.',
      icon: '../../../assets/images/icons/icon11.png',
    },
    {
      title: 'Seamless CRM & System Integration',
      desc: 'Integrate marketing, sales, and CRM platforms for unified and consistent lead management.',
      icon: '../../../assets/images/icons/icon13.png',
    },
    {
      title: 'Personalized Lead Nurturing at Scale',
      desc: 'Deliver targeted communication and content to nurture leads with contextual, relevant experiences.',
      icon: '../../../assets/images/icons/icon14.png',
    }
  ];

  services = [
    {
      number: '01',
      title: 'Lead Capture & Integration',
      desc: 'Automate lead collection from multiple channels and sources.',
    },
    {
      number: '02',
      title: 'Automated Lead Nurturing',
      desc: 'Build workflows for personalized and timely engagement.',
    },
    {
      number: '03',
      title: 'CRM Integration & Optimization',
      desc: 'Integrate and optimize CRM systems for seamless lead management.',
    },
    {
      number: '04',
      title: 'Marketing & Sales Automation Alignment',
      desc: 'Align marketing efforts with sales processes to improve conversions.',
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
      label: 'Increase in Lead Conversion Rates'
    },
    {
      value: 50,
      current: 0,
      suffix: '%',
      label: 'Faster Lead Response Time'
    },
    {
      value: 60,
      current: 0,
      suffix: '%',
      label: 'Improvement in Lead Qualification Accuracy'
    },
    {
      value: 40,
      current: 0,
      suffix: '%',
      label: 'Reduction in Lead Leakage'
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







