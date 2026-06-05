import { AfterViewInit, Component, ElementRef, HostListener, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-colud',
  templateUrl: './colud.component.html',
  styleUrls: ['./colud.component.scss'],
})
export class ColudComponent implements OnInit, AfterViewInit {

  cards = [
    {
      title: 'Business-Aligned Cloud Strategy',
      desc: 'We design cloud roadmaps tailored to your business goals—ensuring every initiative delivers measurable impact and long-term value. ',
      icon: '../../../assets/images/icons/icon12.png',
    },
    {
      title: 'Security & Compliance by Design',
      desc: 'We integrate security at every layer to ensure data protection, regulatory compliance, and proactive risk management.',
      icon: '../../../assets/images/icons/icon11.png',
    },
    {
      title: 'Automation-Driven Infrastructure',
      desc: 'Leverage automation to streamline provisioning, monitoring, and management—delivering greater efficiency with reduced complexity.',
      icon: '../../../assets/images/icons/icon13.png',
    },
    {
      title: 'Continuous Optimization & Cost Efficiency',
      desc: 'We continuously monitor and optimize your cloud environment to ensure peak performance and optimized infrastructure spend.',
      icon: '../../../assets/images/icons/icon14.png',
    }
  ];

  services = [
    {
      number: '01',
      title: 'Cloud Strategy & Consulting ',
      desc: 'Define tailored cloud roadmaps aligned with business and technology goals.',
    },
    {
      number: '02',
      title: 'Cloud Migration & Modernization',
      desc: 'Seamlessly migrate workloads and modernize applications for cloud environments.',
    },
    {
      number: '03',
      title: 'Multi-Cloud & Hybrid Infrastructure ',
      desc: 'Design flexible infrastructures that leverage the best of multiple cloud platforms.',
    }, {
      number: '04',
      title: 'Cloud Security & Compliance ',
      desc: 'Implement robust security frameworks to safeguard data and ensure compliance.',
    },
    {
      number: '05',
      title: 'Infrastructure Automation ',
      desc: 'Automate provisioning, configuration, and management for improved efficiency.',
    },
    {
      number: '06',
      title: 'CloudOps & Monitoring',
      desc: 'Enable real-time visibility, performance optimization, and continuous management.',
    },
    {
      number: '07',
      title: 'Data Center Modernization',
      desc: 'Transform traditional infrastructure into scalable, cloud-ready environments.',
    }, {
      number: '08',
      title: 'Disaster Recovery & Business Continuity  ',
      desc: 'Ensure resilience with reliable backup, recovery, and continuity strategies.',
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
      value: 65,
      current: 0,
      suffix: '%',
      label: 'Faster Cloud Adoption'
    },
    {
      value: 40,
      current: 0,
      suffix: '%',
      label: 'Reduction in Infrastructure Costs'
    },
    {
      value: 2,
      current: 0,
      suffix: 'X',
      label: 'Faster Deployment Cycles'
    },
    {
      value: 50,
      current: 0,
      suffix: '%',
      label: 'Reduction in Downtime'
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







