import { Directive, ElementRef, AfterViewInit, Input, OnDestroy } from '@angular/core';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Directive({
  selector: '[appTextSplitScroll]'
})
export class TextSplitScrollDirective implements AfterViewInit, OnDestroy {

  @Input() baseColor = '#b2b2b2';
  @Input() activeColor = '#000000';

  private letters: HTMLElement[] = [];
  private ctx!: gsap.Context;

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    const root = this.el.nativeElement;
    if (!root || root.dataset.splitDone) return;

    root.dataset.splitDone = 'true';

    const temp = document.createElement('div');
    temp.innerHTML = root.innerHTML;
    root.innerHTML = '';
    this.letters = [];

    const split = (node: ChildNode, parent: HTMLElement) => {
      if (node.nodeType === 3) {
        [...(node.textContent || '')].forEach(ch => {
          const span = document.createElement('span');
          span.innerHTML = ch === ' ' ? '&nbsp;' : ch;
          span.style.color = this.baseColor;
          span.style.display = 'inline-block';
          parent.appendChild(span);
          this.letters.push(span);
        });
        return;
      }

      if (node.nodeName === 'BR') {
        parent.appendChild(document.createElement('br'));
        return;
      }

      const wrap = document.createElement((node as HTMLElement).tagName.toLowerCase());
      parent.appendChild(wrap);

      node.childNodes.forEach(child => split(child, wrap));
    };

    temp.childNodes.forEach(n => split(n, root));

    this.ctx = gsap.context(() => {
      requestAnimationFrame(() => {
        gsap.to(this.letters, {
          color: this.activeColor,
          y: 2,
          stagger: 0.8,
          ease: 'none',
          letterSpacing:0,
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            end: 'bottom 40%',
            scrub: true
          }
        });
      });
    }, root);
  }

  ngOnDestroy(): void {
    this.ctx?.revert();
    this.letters = [];
    ScrollTrigger.getAll().forEach(t => {
      if (t.trigger === this.el.nativeElement) t.kill();
    });
  }
}