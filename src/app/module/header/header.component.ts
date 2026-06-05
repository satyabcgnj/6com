import { ViewportScroller } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/services/common.service';
import { PopupService } from 'src/app/services/popup.service';

@Component({
  selector: 'com-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  isCollapsed = false;
  isJobsOpen = false;
  isScrolled = false;
  mobileServiceOpen = false;
  activeService: any = null;
  activeContent: any = null;
  services = [
    {
      id: 'digital',
      title: 'Digital Engineering',
      desc: 'Empowering flexibility',
      icon: 'fa-solid fa-arrow-right',

      menus: [
        {
          id: 'product',
          title: 'Product & Platform Engineering',
          image: '../../../assets/images/icons/icon3.svg',
          link: '/services/digital-engineering/product-platform-engineering',
          content: {
            title: 'Transform Ideas into Scalable Digital Products',
            desc: 'In a rapidly evolving digital landscape, building products is no longer enough—you need platforms that scale, adapt, and deliver continuous value. '
          }
        },

        {
          id: 'application',
          title: 'Application Modernization',
          image: '../../../assets/images/icons/icon4.svg',
          link: 'services/digital-engineering/application-modernizationg',
          content: {
            title: 'Reimagine Legacy Applications for a Modern Enterprise',
            desc: 'Legacy systems can slow down innovation, increase operational costs, and limit your ability to respond to changing market demands. Modern enterprises need applications that are agile, scalable, and built for continuous evolution.'
          }
        },

        {
          id: 'cloud',
          title: 'Cloud & Infrastructure',
          image: '../../../assets/images/icons/icon8.svg',
          link: 'services/digital-engineering/cloud-infrastructure',
          content: {
            title: 'Power Your Business with Scalable Cloud Foundations ',
            desc: 'In a digital-first world, infrastructure is no longer just support—it’s a strategic enabler of growth. Organizations need cloud environments that are agile, secure, and built to scale with evolving business demands.'
          }
        },

        {
          id: 'mvp',
          title: 'MVP Development',
          image: '../../../assets/images/icons/icon6.svg',
          link: 'services/digital-engineering/mvp-development',
          content: {
            title: 'Accelerate Ideas into Market-Ready Products',
            desc: 'In today’s fast-moving markets, speed and validation are critical. Businesses need a structured approach to test ideas, gather feedback, and evolve quickly without overinvesting in early stages. '
          }
        }
      ]
    },

    {
      id: 'enterprise',
      title: 'Enterprise Automation',
      desc: 'Built for collaboration',
      icon: 'fa-solid fa-arrow-right',

      menus: [
        {
          id: 'workflow',
          title: 'Workflow Automation',
          image: '../../../assets/images/icons/icon3.svg',
          link: "services/enterprise-automation/workflow-automation",
          content: {
            title: 'Streamline Operations with Intelligent Workflow Automation',
            desc: 'Manual workflows create bottlenecks, increase errors, and slow down decision-making. Modern organizations need processes that are efficient, connected, and built for speed. '
          }
        },

        {
          id: 'lead',
          title: 'Lead Automation',
          image: '../../../assets/images/icons/icon4.svg',
          link: "services/enterprise-automation/lead-automation",
          content: {
            title: 'Streamline Lead Management for Faster Conversions',
            desc: 'Managing leads manually often results in missed opportunities, delayed responses, and inconsistent customer engagement. Modern businesses need systems that are responsive, data-driven, and built to convert at scale.'
          }
        },
        {
          id: 'communication',
          title: 'Communication Automation',
          image: '../../../assets/images/icons/icon6.svg',
          link: "services/enterprise-automation/communication-automation",
          content: {
            title: 'Enable Seamless, Intelligent Business Communication',
            desc: 'Disconnected communication leads to delays, inconsistent messaging, and poor customer experiences. Modern businesses need communication systems that are integrated, responsive, and scalable across channels.'
          }
        },
        {
          id: 'hr',
          title: 'HR & Onboarding Automation',
          image: '../../../assets/images/icons/icon9.svg',
          link: "services/enterprise-automation/hr-onboarding-automation",
          content: {
            title: 'Build a High-Performance Workforce from Day One',
            desc: 'Manual HR processes can slow hiring, create inconsistencies, and impact employee experience. Organizations need systems that are efficient, scalable, and designed to support workforce growth.'
          }
        }
      ]
    },

    {
      id: 'user',
      title: 'User Experience',
      desc: 'Designed for enterprise',
      icon: 'fa-solid fa-arrow-right',

      menus: [
        {
          id: 'corporate',
          title: 'Corporate Brand Strategy',
          image: '../../../assets/images/icons/icon2.svg',
          link: "services/user-experience/corporate-brand-strategy",
          content: {
            title: 'Build a Distinct Brand That Commands Attention',
            desc: 'In a competitive landscape, a well-defined brand is more than visibility—it’s a strategic asset. Organizations need a brand that communicates clarity, credibility, and consistency across every touchpoint.'
          }
        },

        {
          id: 'experience',
          title: 'User Experience Design',
          image: '../../../assets/images/icons/icon3.svg',
          link: "services/user-experience/user-experience-design",
          content: {
            title: 'Create Seamless Digital Journeys That Keep Users Engaged',
            desc: 'User expectations continue to evolve, demanding digital experiences that are intuitive, efficient, and engaging across every interaction. Poor usability directly impacts adoption, satisfaction, and business outcomes.'
          }
        },

        {
          id: 'digitalstrategy',
          title: 'Digital Strategy',
          image: '../../../assets/images/icons/icon4.svg',
          link: "services/user-experience/digital-strategy",
          content: {
            title: 'Align Digital Initiatives with Business Priorities',
            desc: 'Organizations are investing heavily in digital initiatives—but without a clear strategy, efforts can become fragmented and ineffective. Businesses need a structured approach to align technology, processes, and goals.'
          }
        }
      ]
    },

    {
      id: 'staffing',
      title: 'Staffing Solutions',
      desc: 'Designed for enterprise',
      icon: 'fa-solid fa-arrow-right',

      menus: [
        {
          id: 'strategic',
          title: 'Strategic IT Staffing',
          image: '../../../assets/images/icons/icon3.svg',
          link: "services/staffing-solutions/strategic-it-staffing",
          content: {
            title: 'Power Execution with a Strategically Aligned Talent Ecosystem',
            desc: 'Technology success depends on having the right skills aligned with the right objectives. Organizations need staffing strategies that are precise, forward-looking, and aligned with evolving business goals. '
          }
        },

        {
          id: 'dedicated',
          title: 'Dedicated IT Teams',
          image: '../../../assets/images/icons/icon6.svg',
          link: "services/staffing-solutions/dedicated-it-teams",
          content: {
            title: 'Build High-Performance Teams Aligned to Your Vision',
            desc: 'Scaling technology initiatives requires more than individual hires—it requires cohesive teams that operate with alignment, ownership, and efficiency. '
          }
        },

        {
          id: 'agile',
          title: 'Agile Workforce Solutions',
          image: '../../../assets/images/icons/icon7.svg',
          link: "services/staffing-solutions/agile-workforce-solutions",
          content: {
            title: 'Adapt Quickly with Flexible Workforce Models',
            desc: 'Fast-changing business environments demand workforce models that can respond instantly to shifting priorities, workloads, and opportunities. '
          }
        }
      ]
    }
  ];

  constructor(
    public CF: CommonService,
    public router: Router,
    private viewportScroller: ViewportScroller,
    private popupService: PopupService

  ) {
    this.activeService = this.services[0];
    this.activeContent = this.services[0].menus[0];
  }

  ngOnInit(): void {

    this.activeService = this.services[0];
    this.activeContent = this.services[0].menus[0];

  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleNavbar() {
    this.isCollapsed = !this.isCollapsed;
  }

  redirectPage(page: any) {
    this.isCollapsed = false;
    this.router.navigateByUrl(page).then(() => {
      this.viewportScroller.scrollToPosition([0, 0]);
    });
  }

  setService(service: any) {
    this.activeService = service;
    this.activeContent = service.menus[0];
  }

  setContent(menu: any) {
    this.activeContent = menu;
  }

  redirect_to(page: any) {
    this.isCollapsed = false;
    this.isJobsOpen = false;
    this.mobileServiceOpen = false;
    this.router.navigateByUrl(page.link).then(() => {
      this.viewportScroller.scrollToPosition([0, 0]);
    });
  }


  Apply_job() {
    this.popupService.openPopup();
  }

}


