import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-blogs',
  templateUrl: './blogs.component.html',
  styleUrls: ['./blogs.component.scss'],
})
export class BlogsComponent implements OnInit {

  blogs = [
    {
      image: '../../../assets/images/services/27.jpg',
      title: 'How a SaaS Company Scaled from MVP to Multi-Tenant Platform Supporting 1M+ Users',
      author: '23 Jan, 2026'
    },
    {
      image: '../../../assets/images/services/06.jpeg',
      title: 'Modernizing Legacy Systems: From Monolith to Microservices with 60 Performance Gains ',
      author: '17 Feb, 2026'
    },
    {
      image: '../../../assets/images/services/48.jpg',
      title: 'Optimizing Cloud Infrastructure for a FinTech Firm: Reducing Costs by 40 While Improving Uptime',
      author: '11 May, 2026'
    },
    {
      image: '../../../assets/images/services/19.jpeg',
      title: 'Eliminating Operational Bottlenecks: Automating Business Workflows to Achieve 3X Faster Execution',
      author: '2 Jan, 2026'
    },
    {
      image: '../../../assets/images/services/25.jpg',
      title: 'Closing Critical Skill Gaps: Building a High-Impact Tech Team in 50 Less Time ',
      author: '4 Mar, 2026'
    },
    {
      image: '../../../assets/images/services/03.jpeg',
      title: 'Accelerating Employee Onboarding: Reducing Onboarding Time by 50 Through Automation',
      author: '23 Dec, 2025'
    }
  ];

  constructor(
    public router: Router
  ) {

  }

  ngOnInit(): void {

  }

   learn_more() {
    this.router.navigateByUrl(`/blog-details/${this.blogs[0].title}`)
  }


}









