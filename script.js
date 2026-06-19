
// TYPEWRITER
const words = ['Full Stack Developer', 'Web Designer', 'Problem Solver', 'Code Crafter'];
let wi = 0, ci = 0, deleting = false;
const tw = document.getElementById('typewriter');
function type() {
  const w = words[wi];
  if (!deleting) {
    tw.textContent = w.slice(0, ci+1); ci++;
    if (ci === w.length) { deleting = true; setTimeout(type, 1800); return; }
  } else {
    tw.textContent = w.slice(0, ci-1); ci--;
    if (ci === 0) { deleting = false; wi = (wi+1)%words.length; }
  }
  setTimeout(type, deleting ? 60 : 100);
}
type();

// CAR SWITCH
const carMap = {
  sd:     { id:'car-sd',     label:'⚡ SD — AWAL PERJALANAN' },
  smp:    { id:'car-smp',    label:'🚀 SMP — MULAI NGEBUT' },
  smk:    { id:'car-smk',    label:'🏎️ SMK — SPORT MODE' },
  kuliah: { id:'car-kuliah', label:'⚡ KULIAH — SUPERCAR MODE' }
};
function switchCar(stage, btn) {
  Object.values(carMap).forEach(c => {
    const el = document.getElementById(c.id);
    if(el) { el.style.display = 'none'; el.style.opacity = '0'; }
  });
  ['sd','smp','smk','kuliah'].forEach(s => {
    const el = document.getElementById('info-'+s);
    if(el) el.classList.remove('visible');
  });
  const car = document.getElementById(carMap[stage].id);
  if(car) { car.style.display = 'block'; setTimeout(() => { car.style.opacity = '1'; car.style.transition = 'opacity 0.4s'; }, 10); }
  const info = document.getElementById('info-'+stage);
  if(info) info.classList.add('visible');
  document.getElementById('stage-label').textContent = carMap[stage].label;
  document.querySelectorAll('.journey-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

// NAVBAR ACTIVE
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 80) current = s.id; });
  navLinks.forEach(l => { l.classList.remove('active'); if (l.getAttribute('href') === '#'+current) l.classList.add('active'); });
});

// REVEAL ON SCROLL
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      e.target.querySelectorAll('.progress-fill').forEach(bar => { bar.style.width = bar.dataset.width; });
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// MOBILE MENU
function toggleMenu() { document.getElementById('mobile-menu').classList.toggle('open'); }
function closeMobileMenu() { document.getElementById('mobile-menu').classList.remove('open'); }

// SEND MSG
function sendMsg() {
  const btn = event.target.closest('button');
  const orig = btn.innerHTML;
  btn.innerHTML = '✅ Pesan Terkirim!';
  btn.style.background = 'linear-gradient(135deg,#4ADE80,#16A34A)';
  setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; }, 3000);
}

// PARTICLES
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
const particles = [];
for (let i = 0; i < 60; i++) {
  particles.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, vx: (Math.random()-0.5)*0.3, vy: (Math.random()-0.5)*0.3, r: Math.random()*1.5+0.5, alpha: Math.random()*0.4+0.1, color: Math.random()>0.5?'0,212,255':'123,47,255' });
}
function animParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(${p.color},${p.alpha})`; ctx.fill();
  });
  for (let i = 0; i < particles.length; i++) {
    for (let j = i+1; j < particles.length; j++) {
      const dx = particles[i].x-particles[j].x, dy = particles[i].y-particles[j].y;
      const dist = Math.sqrt(dx*dx+dy*dy);
      if (dist < 100) { ctx.beginPath(); ctx.strokeStyle = `rgba(0,212,255,${0.04*(1-dist/100)})`; ctx.lineWidth = 0.5; ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y); ctx.stroke(); }
    }
  }
  requestAnimationFrame(animParticles);
}
animParticles();

// AUTO CYCLE CARS
const carStages = ['sd','smp','smk','kuliah'];
let carIdx = 0;
setInterval(() => {
  carIdx = (carIdx+1) % carStages.length;
  const tabs = document.querySelectorAll('.journey-tab');
  switchCar(carStages[carIdx], tabs[carIdx]);
}, 4000);
