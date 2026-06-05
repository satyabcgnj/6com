import { AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { PopupService } from 'src/app/services/popup.service';

@Component({
  selector: 'app-aboutus',
  templateUrl: './aboutus.component.html',
  styleUrls: ['./aboutus.component.scss'],
})
export class AboutusComponent implements OnInit, AfterViewInit {
  marquee = [
    { title: 'PERFORMANCE' },
    { title: 'Growth' },
    { title: 'Digital' },
    { title: 'Tech' }
  ]

  portfolioCards = [
    {
      year: '2025',
      title: 'How to build a future-ready company culture',
      image: 'assets/images/services/project-01.jpg'
    },
    {
      year: '2025',
      title: 'Top trends shaping business strategy in 2025',
      image: 'assets/images/services/project-02.jpg'
    },
    {
      year: '2025',
      title: 'How data-driven decisions drive better business outcomes',
      image: 'assets/images/services/project-03.jpg'
    }
  ];

  constructor(
    private popupService: PopupService
  ) {

  }

  ngOnInit(): void {

  }

  ngAfterViewInit(): void {
    this.startCounterOnScroll();
    this.Right_to_left_scrolling();
  }

  // *\--------------------------------------\*

  startCounterOnScroll() {
    const section = document.querySelector('.counter-wrapper');
    if (!section) return;
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counters = document.querySelectorAll('.counter');
          counters.forEach((counter: any) => {
            const target = +counter.getAttribute('data-target');
            const speed = 200;
            const updateCount = () => {
              const count = +counter.innerText;
              const increment = Math.ceil(target / speed);
              if (count < target) {
                counter.innerText = count + increment;
                setTimeout(updateCount, 10);
              } else {
                counter.innerText = target + '+';
              }
            };
            updateCount();
          });
          observer.unobserve(section);
        }
      });
    }, {
      threshold: 0.5
    });
    observer.observe(section);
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

Apply_job() {
    this.popupService.openPopup();
  }

}









