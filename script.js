gsap.registerPlugin(ScrollTrigger);

const starsCanvas = document.querySelector('.stars-canvas');
const ctx = starsCanvas.getContext('2d');

function resizeCanvas() {
  starsCanvas.width = window.innerWidth;
  starsCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const stars = [];
const starCount = 80;

class Star {
  constructor() {
    this.x = Math.random() * starsCanvas.width;
    this.y = Math.random() * (starsCanvas.height * 0.6);
    this.size = Math.random() * 1.5;
    this.opacity = Math.random() * 0.5 + 0.3;
    this.twinkleSpeed = Math.random() * 0.02 + 0.01;
    this.twinkleAmount = 0;
  }

  update() {
    this.twinkleAmount += this.twinkleSpeed;
    this.opacity = 0.3 + Math.sin(this.twinkleAmount) * 0.4;
  }

  draw() {
    ctx.fillStyle = `rgba(255, 255, 200, ${this.opacity})`;
    ctx.shadowColor = `rgba(255, 200, 100, ${this.opacity * 0.6})`;
    ctx.shadowBlur = 3;
    ctx.fillRect(this.x, this.y, this.size, this.size);
  }
}

for (let i = 0; i < starCount; i++) {
  stars.push(new Star());
}

function animateStars() {
  ctx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
  stars.forEach((star) => {
    star.update();
    star.draw();
  });
  requestAnimationFrame(animateStars);
}
animateStars();

function createParticles() {
  const particlesContainer = document.querySelector('.particles');
  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particlesContainer.appendChild(particle);

    gsap.to(particle, {
      y: Math.random() * 100 - 50,
      x: Math.random() * 100 - 50,
      opacity: 0,
      duration: Math.random() * 3 + 2,
      repeat: -1,
      delay: Math.random() * 2,
    });
  }
}
createParticles();

function createConfetti() {
  const confettiZone = document.querySelector('.confetti-zone');
  const colors = ['#ffd700', '#ff8b5c', '#ff5e9a', '#8be4ff', '#e6ff7d'];
  const pieces = 70;

  for (let i = 0; i < pieces; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti-piece');
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-10px';
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration = (Math.random() * 1.3 + 1.6) + 's';
    confetti.style.animationDelay = (Math.random() * 1.2) + 's';
    confetti.style.opacity = 0;
    confetti.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';

    confettiZone.appendChild(confetti);

    const lifetime = (parseFloat(confetti.style.animationDuration) + parseFloat(confetti.style.animationDelay)) * 1000 + 500;
    setTimeout(() => {
      confetti.remove();
    }, lifetime);
  }
}

createConfetti();

function createShootingStar() {
  const zone = document.querySelector('.confetti-zone');
  const star = document.createElement('div');
  star.classList.add('shooting-star');
  star.style.top = Math.random() * 35 + '%';
  star.style.left = '-16%';
  zone.appendChild(star);
  setTimeout(() => {
    star.remove();
  }, 1300);
}

setInterval(createShootingStar, 3500);

const revealWords = document.querySelectorAll('.reveal-word');

revealWords.forEach((word, index) => {
  gsap.fromTo(
    word,
    {
      opacity: 0,
      y: 50,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: index * 0.2,
      scrollTrigger: {
        trigger: word,
        start: 'top 70%',
        end: 'top 30%',
        scrub: 0.5,
        markers: false,
      },
    }
  );
});

gsap.fromTo(
  '.reveal-decoration .deco-dot',
  {
    opacity: 0,
    y: -20,
  },
  {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.1,
    scrollTrigger: {
      trigger: '.reveal-decoration',
      start: 'top 70%',
      end: 'top 40%',
      scrub: 0.5,
    },
  }
);

gsap.fromTo(
  '.message-box',
  {
    opacity: 0,
    scale: 0.9,
    y: 30,
  },
  {
    opacity: 1,
    scale: 1,
    y: 0,
    duration: 1,
    scrollTrigger: {
      trigger: '.message-section',
      start: 'top 60%',
      end: 'top 20%',
      scrub: 0.5,
    },
  }
);

gsap.fromTo(
  '.candles-title',
  {
    opacity: 0,
    rotationX: -20,
  },
  {
    opacity: 1,
    rotationX: 0,
    duration: 1,
    scrollTrigger: {
      trigger: '.candles-section',
      start: 'top 70%',
      end: 'top 40%',
      scrub: 0.5,
    },
  }
);

gsap.fromTo(
  '.blow-button',
  {
    opacity: 0,
    y: 40,
  },
  {
    opacity: 1,
    y: 0,
    duration: 0.8,
    scrollTrigger: {
      trigger: '.candles-container',
      start: 'top 60%',
      end: 'top 30%',
      scrub: 0.5,
    },
  }
);

gsap.fromTo(
  '.candles-decoration .candle-deco',
  {
    opacity: 0,
    scale: 0,
  },
  {
    opacity: 1,
    scale: 1,
    duration: 0.6,
    stagger: 0.1,
    scrollTrigger: {
      trigger: '.candles-decoration',
      start: 'top 70%',
      end: 'top 40%',
      scrub: 0.5,
    },
  }
);

gsap.fromTo(
  '.final-content',
  {
    opacity: 0,
    y: 50,
  },
  {
    opacity: 1,
    y: 0,
    duration: 1.2,
    scrollTrigger: {
      trigger: '.final-section',
      start: 'top 70%',
      end: 'top 20%',
      scrub: 0.5,
    },
  }
);

const blowButton = document.getElementById('blowBtn');
const flames = document.querySelectorAll('.flame');
const wishesText = document.getElementById('wishesText');

let candlesBlown = false;

blowButton.addEventListener('click', () => {
  if (candlesBlown) return;

  candlesBlown = true;

  const windEffect = blowButton.querySelector('.wind-effect');
  windEffect.classList.add('active');

  gsap.to(flames, {
    duration: 0.5,
    stagger: 0.1,
    opacity: 0,
    scaleY: 0,
    y: -20,
    ease: 'back.in',
  });

  flames.forEach((flame) => {
    flame.classList.add('blown');
  });

  setTimeout(() => {
    wishesText.classList.add('show');
    gsap.to(wishesText, {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out',
    });

    createSparkles();

    setTimeout(() => {
      blowButton.disabled = false;
    }, 2000);
  }, 600);

  blowButton.disabled = true;
});

function createSparkles() {
  const container = document.querySelector('.candles-container');
  
  const sparkleCount = 25;
  for (let i = 0; i < sparkleCount; i++) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'absolute';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.background = 'var(--accent-gold)';
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.left = '50%';
    sparkle.style.top = '50%';
    sparkle.style.boxShadow = '0 0 10px var(--accent-gold), 0 0 20px var(--accent-warm)';

    container.appendChild(sparkle);

    const angle = (Math.PI * 2 * i) / sparkleCount;
    const distance = Math.random() * 80 + 120;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 40;

    gsap.to(sparkle, {
      x: tx,
      y: ty,
      opacity: 0,
      scale: Math.random() * 0.5 + 0.8,
      duration: Math.random() * 0.6 + 0.8,
      ease: 'power2.out',
      onComplete: () => {
        sparkle.remove();
      },
    });
  }
  
  const emberCount = 15;
  for (let i = 0; i < emberCount; i++) {
    const ember = document.createElement('div');
    ember.style.position = 'absolute';
    ember.style.width = '5px';
    ember.style.height = '5px';
    ember.style.background = '-webkit-radial-gradient(circle, #ff9d4d 0%, #ff6b35 100%)';
    ember.style.background = 'radial-gradient(circle, #ff9d4d 0%, #ff6b35 100%)';
    ember.style.borderRadius = '50%';
    ember.style.pointerEvents = 'none';
    ember.style.left = '50%';
    ember.style.top = '50%';
    ember.style.boxShadow = '0 0 12px #ff6b35, 0 0 24px rgba(255, 107, 53, 0.6)';

    container.appendChild(ember);

    const spreadAngle = (Math.PI * 2 * i) / emberCount;
    const spreadDistance = Math.random() * 50 + 40;
    const emberX = Math.cos(spreadAngle) * spreadDistance;
    const emberY = Math.sin(spreadAngle) * spreadDistance + 20;
    
    const fallDistance = Math.random() * 150 + 120;
    const duration = Math.random() * 1.2 + 1.5;

    gsap.to(ember, {
      x: emberX,
      y: emberY + fallDistance,
      opacity: 0,
      scale: Math.random() * 0.3 + 0.4,
      duration: duration,
      ease: 'power1.in',
      onComplete: () => {
        ember.remove();
      },
    });
  }
}

function createMessageSparkles(x, y) {
  const messageBox = document.querySelector('.wish-section');
  if (!messageBox) return;

  const sparkleCount = 14;
  for (let i = 0; i < sparkleCount; i++) {
    const spark = document.createElement('div');
    spark.classList.add('message-sparkle');
    spark.style.left = x + 'px';
    spark.style.top = y + 'px';
    messageBox.appendChild(spark);

    const dx = (Math.random() - 0.5) * 220;
    const dy = -Math.random() * 220 - 40;
    const dur = Math.random() * 0.8 + 0.7;

    gsap.to(spark, {
      x: dx,
      y: dy,
      opacity: 0,
      scale: Math.random() * 0.9 + 0.8,
      duration: dur,
      ease: 'expo.out',
      onComplete: () => spark.remove(),
    });
  }
}

function setupWishCards() {
  const wishText = document.getElementById('wishText');
  const cards = document.querySelectorAll('.wish-card');

  cards.forEach((card) => {
    card.addEventListener('click', (event) => {
      const message = card.getAttribute('data-wish');
      wishText.textContent = message;
      gsap.fromTo(
        wishText,
        { scale: 0.95, opacity: 0.4 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.2)' }
      );

      const rect = card.getBoundingClientRect();
      createMessageSparkles(rect.left + rect.width / 2, rect.top + 30);
      createMessageSparkles(rect.left + rect.width / 2, rect.top + 30);
      createMessageSparkles(rect.left + rect.width / 2, rect.top + 30);
    });
  });
}

setupWishCards();

const sunContainer = document.querySelector('.sun-container');
if (sunContainer) {
  gsap.set(sunContainer, { y: 0 });

  ScrollTrigger.create({
    onUpdate: (self) => {
      gsap.to(sunContainer, {
        y: 0,
        duration: 0.3,
        overwrite: 'auto',
      });
    },
  });
}

window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});

function createStarShower(e) {
  const showerCount = 10;
  for (let i = 0; i < showerCount; i++) {
    const star = document.createElement('div');
    star.classList.add('click-star');
    star.style.top = `${e.clientY + (Math.random() - 0.5) * 40}px`;
    star.style.left = `${e.clientX + (Math.random() - 0.5) * 40}px`;
    star.style.animationDuration = (Math.random() * 0.8 + 0.5) + 's';
    document.body.appendChild(star);
    setTimeout(() => star.remove(), 1200);
  }
}

document.addEventListener('click', (event) => {
  const isWishCard = event.target.closest('.wish-card');
  const isBlowBtn = event.target.closest('#blowBtn');
  if (!isWishCard && !isBlowBtn) {
    createStarShower(event);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === ' ' || e.key === 'Enter') {
    if (document.activeElement === blowButton) {
      blowButton.click();
    }
  }
});