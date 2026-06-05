import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-workflow',
  templateUrl: './workflow.component.html',
  styleUrls: ['./workflow.component.scss'],
})
export class WorkflowComponent implements OnInit, AfterViewInit {

  cards = [
    {
      title: 'End-to-End Process Automation',
      desc: 'We automate complete workflows across functions, ensuring seamless execution and reduced manual dependencies. ',
      icon: '../../../assets/images/icons/icon12.png',
    },
    {
      title: 'Seamless System Integration',
      desc: 'Connect multiple applications and tools to create unified, frictionless workflows across your ecosystem. ',
      icon: '../../../assets/images/icons/icon11.png',
    },
    {
      title: 'Scalable Automation Frameworks',
      desc: 'Design automation systems that evolve with your business, enabling continuous growth and adaptability.',
      icon: '../../../assets/images/icons/icon13.png',
    },
    {
      title: ' Rapid Implementation & Adoption',
      desc: 'Deploy automation solutions quickly with minimal disruption, ensuring faster time-to-value.',
      icon: '../../../assets/images/icons/icon14.png',
    }
  ];

  services = [
    {
      number: '01',
      title: 'Workflow Design & Implementation',
      desc: 'Design optimized workflows tailored to your business processes.',
    },
    {
      number: '02',
      title: 'Business Process Automation (BPA)',
      desc: 'Automate repetitive and rule-based business operations.',
    },
    {
      number: '03',
      title: 'Approval & Task Automation',
      desc: 'Streamline approvals and task management for faster execution.',
    },
    {
      number: '04',
      title: 'Monitoring & Performance Optimization',
      desc: 'Track workflow performance and continuously improve efficiency.',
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
      value: 60,
      current: 0,
      suffix: '%',
      label: 'Reduction in Manual Effort'
    },
    {
      value: 3,
      current: 0,
      suffix: 'X',
      label: 'Faster Process Execution'
    },
    {
      value: 50,
      current: 0,
      suffix: '%',
      label: 'Reduction in Operational Errors'
    },
    {
      value: 45,
      current: 0,
      suffix: '%',
      label: 'Increase in Productivity'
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







