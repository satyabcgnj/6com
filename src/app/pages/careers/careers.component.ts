import {
  Component,
  AfterViewInit
} from '@angular/core';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { PopupService } from 'src/app/services/popup.service';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-careers',
  templateUrl: './careers.component.html',
  styleUrls: ['./careers.component.scss'],
})
export class CareersComponent implements AfterViewInit {

  activeJobIndex: number | null = 0;

  benefits = [
    {
      title: 'Innovation-First Culture',
      description: 'Work with the latest web standards, automation, and modern technologies to stay ahead of the curve.',
      icon: 'fa-solid fa-laptop-code'
    },
    {
      title: 'Growth & Mentorship',
      description: 'Continuous learning through active collaboration, peer review, and professional growth opportunities.',
      icon: 'fa-solid fa-chart-line'
    },
    {
      title: 'Work-Life Harmony',
      description: 'We prioritize a sustainable work-life balance with flexible working environments and generous time-off policies.',
      icon: 'fa-solid fa-scale-balanced'
    },
    {
      title: 'Collaborative Environment',
      description: 'Join a cross-functional team of passionate engineers and designers that values inclusivity and transparency.',
      icon: 'fa-solid fa-users'
    }
  ];

  jobs = [
    {
      title: 'Lead Angular Developer',
      department: 'Engineering',
      location: 'Remote (US/India)',
      type: 'Full-time',
      experience: '5+ Years',
      description: 'We are seeking an experienced Angular Developer to lead the development of our enterprise platforms. You will be responsible for creating robust architectural systems, collaborating with design teams, and ensuring high-performance standards.',
      responsibilities: [
        'Design and architect performant, reusable, and scalable Angular applications.',
        'Implement clean code practices, writing unit tests and performing code reviews.',
        'Optimize performance and responsiveness of complex web systems.',
        'Mentor junior developers and lead technical solution design.'
      ],
      requirements: [
        'Deep understanding of Angular ecosystem, RxJS, NgRx, and TypeScript.',
        'Experience with modern frontend tooling, CSS preprocessors (SASS/SCSS), and Bootstrap.',
        'Familiarity with state management libraries and performance profiling tools.',
        'Strong communication skills and experience working in agile environments.'
      ]
    },
    {
      title: 'UI/UX Product Designer',
      department: 'Design',
      location: 'Hybrid (Piscataway, NJ)',
      type: 'Full-time',
      experience: '3+ Years',
      description: 'We are looking for a creative UI/UX Product Designer to design intuitive, elegant user interfaces for enterprise products. You will turn user workflows into interactive, engaging, and high-fidelity mockups.',
      responsibilities: [
        'Collaborate with product managers and engineers to design clean user flows and journeys.',
        'Create interactive mockups, high-fidelity prototypes, and design systems in Figma.',
        'Incorporate user research, feedback, and analytics to iterate and refine designs.',
        'Ensure visual consistency and excellence across web and mobile platforms.'
      ],
      requirements: [
        'Strong portfolio demonstrating UI/UX principles, design system organization, and layouts.',
        'Proficiency in Figma, Adobe XD, or similar modern design tools.',
        'Basic understanding of frontend constraints (HTML, CSS, modern framework components).',
        'Exceptional attention to visual detail, typography, and color harmony.'
      ]
    },
    {
      title: 'Full-Stack Node.js Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      experience: '4+ Years',
      description: 'Join us in designing, developing, and deploying robust backend services and microservices. You will work on API integrations, database models, and server infrastructure.',
      responsibilities: [
        'Develop secure, scalable, and optimized Node.js APIs and backend microservices.',
        'Integrate databases (SQL, NoSQL) and cache layers (Redis) for fast performance.',
        'Deploy, scale, and maintain cloud infrastructure under automated workflows.',
        'Collaborate on systems integration and API designs with frontend teams.'
      ],
      requirements: [
        'Proficient with Node.js, Express, TypeScript, and database engines (PostgreSQL, MongoDB).',
        'Strong knowledge of asynchronous coding, RESTful APIs, and event-driven patterns.',
        'Experience with Docker, Kubernetes, AWS/GCP, or modern CI/CD pipelines.',
        'Familiarity with authorization standards (OAuth2, JWT).'
      ]
    }
  ];

  constructor(private popupService: PopupService) { }

  ngAfterViewInit(): void {
    // Card animation on load
    gsap.from('.animate-card', {
      opacity: 0,
      y: 40,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out'
    });

    // Job animation on scroll
    gsap.from('.animate-job', {
      scrollTrigger: {
        trigger: '.open-positions',
        start: 'top 80%',
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out'
    });
  }

  toggleJob(index: number): void {
    this.activeJobIndex = this.activeJobIndex === index ? null : index;
  }

  openApplicationForm(): void {
    this.popupService.openPopup();
  }

  Apply_job(): void {
    this.openApplicationForm();
  }
}
