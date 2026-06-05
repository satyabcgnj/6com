import { AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { PopupService } from 'src/app/services/popup.service';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit, AfterViewInit {
  @ViewChild('myVideo', { static: false }) videoRef!: ElementRef<HTMLVideoElement>;

  cards = [
    {
      title: 'Innovation - first Approach',
      desc: 'We prioritize modern frameworks and agentic integration to ensure your technology remains future-proof.',
      icon: '../../../assets/images/icons/icon1.svg',
    },
    {
      title: 'Operational Partnership',
      desc: 'We view ourselves as an extension of your leadership team. Our goal is to be a multi-year partner that evolves with your company.',
      icon: '../../../assets/images/icons/icon2.svg',
    },
    {
      title: 'Future-ready Solutions',
      desc: 'We don’t just build for today’s needs; we architect systems that are ready for the next wave of automation.',
      icon: '../../../assets/images/icons/icon3.svg',
    }
  ];

  services = [
    {
      title: 'Digital Engineering',
      img: '../../../assets/images/home/25.jpg',
      points: [
        {
          name: 'Product & Platform Engineering',
          route: '/services/digital-engineering/product-platform-engineering'
        },
        {
          name: 'Application Modernization',
          route: '/services/digital-engineering/application-modernizationg'
        },
        {
          name: 'Cloud & Infrastructure',
          route: '/services/digital-engineering/cloud-infrastructure'
        },
        {
          name: 'MVP Development',
          route: '/services/digital-engineering/mvp-development'
        }
      ],
    },

    {
      title: 'Enterprise Automation',
      img: '../../../assets/images/home/26.jpg',
      points: [
        {
          name: 'Workflow Automation',
          route: '/services/enterprise-automation/workflow-automation'
        },
        {
          name: 'Lead Automation',
          route: '/services/enterprise-automation/lead-automation'
        },
        {
          name: 'Communication Automation',
          route: '/services/enterprise-automation/communication-automation'
        },
        {
          name: 'HR & Onboarding Automation',
          route: '/services/enterprise-automation/hr-onboarding-automation'
        }
      ]
    },

    {
      title: 'User Experience',
      img: '../../../assets/images/home/27.jpg',
      points: [
        {
          name: 'Corporate Brand Strategy',
          route: '/services/user-experience/corporate-brand-strategy'
        },
        {
          name: 'User Experience Design',
          route: '/services/user-experience/user-experience-design'
        },
        {
          name: 'Digital Strategy',
          route: '/services/user-experience/digital-strategy'
        }
      ]
    },

    {
      title: 'Staffing Solutions',
      img: '../../../assets/images/home/05.jpg',
      points: [
        {
          name: 'Strategic IT Staffing',
          route: '/services/staffing-solutions/strategic-it-staffing'
        },
        {
          name: 'Dedicated IT Teams',
          route: '/services/staffing-solutions/dedicated-it-teams'
        },
        {
          name: 'Agile Workforce Solutions',
          route: '/services/staffing-solutions/agile-workforce-solutions'
        }
      ]
    }
  ];

  marquee = [
    { title: 'PERFORMANCE' },
    { title: 'Growth' },
    { title: 'Digital' },
    { title: 'Tech' }
  ]

  @ViewChild('counterSection') counterSection!: ElementRef;
  count1 = 0;
  count2 = 0;
  count3 = 0;
  count4 = 0;
  private hasAnimated = false;

  stats = [
    {
      icon: '../../../assets/images/icons/icon6.svg',
      value: 0,
      label: 'Years of work experience',
      target: 14,
      key: ''
    },
    {
      icon: '../../../assets/images/icons/icon7.svg',
      value: 0,
      label: 'Projects',
      target: 250,
      key: '+'
    },
    {
      icon: '../../../assets/images/icons/icon8.svg',
      value: 0,
      label: 'Team members',
      target: 50,
      key: '+'
    },
    {
      icon: '../../../assets/images/icons/icon9.svg',
      value: 0,
      label: 'Satisfaction Rate',
      target: 98,
      key: '%'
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
  logos = [
    '../../../assets/images/icons/logo_01.png',
    '../../../assets/images/icons/logo_02.png',
    '../../../assets/images/icons/logo_03.png',
    '../../../assets/images/icons/logo_04.png',
    '../../../assets/images/icons/logo_05.png',
    '../../../assets/images/icons/logo_06.png',
    '../../../assets/images/icons/logo_07.png',
    '../../../assets/images/icons/logo_08.png',
    '../../../assets/images/icons/logo_09.png',
    '../../../assets/images/icons/logo_10.png',
    '../../../assets/images/icons/logo_11.png',
    '../../../assets/images/icons/logo_12.png',
    '../../../assets/images/icons/logo_13.png',
    '../../../assets/images/icons/logo_14.png',
    '../../../assets/images/icons/logo_15.png',
  ];

  constructor(
    public router: Router,
    private popupService: PopupService
  ) {

  }

  ngOnInit(): void {

  }


  ngAfterViewInit() {
    this.videoplay();
    this.text_animation();
    this.number_counter();
    this.scrolling();
    this.Right_to_left_scrolling();
  }


  videoplay(): void {
    const videoElement = this.videoRef.nativeElement;
    videoElement.muted = true;
    videoElement.loop = true;
    videoElement.play().catch((err) => {
      console.warn('Autoplay prevented:', err);
    });
  }

  text_animation(): void {
    const tl = gsap.timeline();

    tl.from('.tag', { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out' })
      .from('.hero h1', { y: 60, opacity: 0, duration: 1, ease: 'power3.out' }, "-=0.4")
      .from('.sub_tag', { y: 60, opacity: 0, duration: 1, ease: 'power3.out' }, "-=0.5")
      .from('.btn_animation', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, "-=0.6");
  }

  // ===================================================================================

  startCounters() {
    this.stats.forEach(item => {
      this.animate(item, item.target, 1200);
    });
  }

  number_counter(): void {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];

      if (entry.isIntersecting && !this.hasAnimated) {
        this.hasAnimated = true;
        this.startCounters();
      }
    }, {
      threshold: 0.4   // triggers when 40% visible
    });

    observer.observe(this.counterSection.nativeElement);
  }

  // ========================================================================================

  animate(item: any, end: number, duration: number) {
    let current = 0;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      current += increment;

      if (current >= end) {
        current = end;
        clearInterval(timer);
      }

      item.value = Math.floor(current);

    }, stepTime);
  }

  // ==================================== Service Section=========================================
  @ViewChildren('serviceCard')
  serviceCards!: QueryList<ElementRef>;

  scrolling(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {

          if (entry.isIntersecting) {

            setTimeout(() => {
              entry.target.classList.add('active');
            }, index * 180);
          }
        });
      },
      {
        threshold: 0.2
      }
    );
    this.serviceCards.forEach((card) => {
      observer.observe(card.nativeElement);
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


  learn_more(path: any) {
    this.router.navigateByUrl(`/blog-details/${path}`)
  }


  Apply_job() {
    this.popupService.openPopup();
  }
}











