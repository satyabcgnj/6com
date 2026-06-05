const tabs = document.querySelectorAll('.tab');
const sections = document.querySelectorAll('.section');
const content = document.querySelector('.content');
const circle = document.querySelector('.circle');

const colorMap = [
  '#8714ec', // Index 0:
  '#3f740f', // Index 1:
  '#024f4c', // Index 2:
  '#ae034a', // Index 3:
  '#137759', // Index 4:
  '#791ef0', // Index 5:
  '#ce1139', // Index 6;
  '#147c9e'  // Index 7:
];

let activeIndex = 0; 
let scrollTimeout;

function checkActiveSection() {
    sections.forEach((section, i) => {
        const rect = section.getBoundingClientRect();
        
        if (rect.top >= -window.innerHeight * 0.25 && rect.top < window.innerHeight * 0.75) {
            if (activeIndex !== i) { // Only update if the index has changed
                activeIndex = i;
                setActiveTab(i);
                rotateCircle(i);
            }
        }
    });
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const idx = tab.dataset.index;
    const target = document.querySelector(`.section[data-index="${idx}"]`);
    target.scrollIntoView({ behavior: 'smooth' });
    setActiveTab(parseInt(idx));
    rotateCircle(parseInt(idx));
  });
});

content.addEventListener('scroll', () => {
    checkActiveSection(); 

    clearTimeout(scrollTimeout);
    
    scrollTimeout = setTimeout(checkActiveSection, 150);
});

function setActiveTab(index) {
  tabs.forEach(tab => tab.classList.remove('active'));
  tabs[index].classList.add('active');

  document.body.className = document.body.className
      .split(' ')
      .filter(c => !c.startsWith('color-'))
      .join(' ');

  document.body.classList.add(`color-${index}`);
  // ---------------------------------------------

  document.body.style.background = colorMap[index];
  document.body.style.transition = 'background 0.8s ease'; 
}

function rotateCircle(index) {
  const angleStep = 15;
  const rotateDeg = -index * angleStep;
  circle.style.transform = `rotate(${rotateDeg}deg)`;
}

// Initialize
setActiveTab(0);
rotateCircle(0);