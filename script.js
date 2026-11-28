// Coursework PRs are open submissions. Link both the PR and the exact code snapshot used for evidence.
const contributions = [
  { id:'R42-T041', topic:'Hand gesture images · CNN', title:'Validate the data contract', summary:'Added record and dataset validation for IDs, 4×4 pixel arrays and binary labels, with explicit errors for malformed records.', sha:'639576dd5a24e65f901bbaf7105c4942283a380b', pr:51 },
  { id:'R42-T042', topic:'Sign-language MNIST · CNN', title:'Prevent split leakage', summary:'Built a deterministic split manifest and a validator that rejects overlap between train, validation and test IDs.', sha:'d14218fe3dea7234e40cb2141f2efdf0083eb1a3', pr:52 },
  { id:'R42-T043', topic:'Oxford-IIIT pets · transfer learning', title:'Compare a minimal baseline', summary:'Implemented a majority-class baseline fitted on training records, then evaluated accuracy and macro F1 on held-out data.', sha:'c924f1468d5688096a14bc44d3babd05f180028e', pr:53 },
  { id:'R42-T044', topic:'SVHN house numbers · CNN', title:'Verify evaluation metrics', summary:'Implemented precision, recall, F1 and accuracy, including explicit behavior when a denominator is zero.', sha:'fde06a32eb759e74085e1e5795cedd5526d23af8', pr:54 },
  { id:'R42-T045', topic:'Garbage classification · transfer learning', title:'Make preprocessing explicit', summary:'Normalized pixel values from 0–255 to 0–1 and added the channel dimension, with checks for invalid ranges and shapes.', sha:'d87cc64edc2f6322aeda6f3b504c23ac7351eec0', pr:55 },
  { id:'R42-T046', topic:'Weather images · CNN', title:'Add a bounded CPU smoke run', summary:'Built a fixed-seed tiny linear classifier run capped at 20 updates, with checks for reproducibility and finite loss.', sha:'2ccef02a7f1a8aa687601fd54b1ba829b7ce141d', pr:56 },
  { id:'R42-T047', topic:'Yoga pose images · CNN', title:'Record reproducible configuration', summary:'Created a serializable configuration for seed, schema version, feature order and split IDs, with strict validation.', sha:'0163fd5dad03da12331ec7608c3691adcda29f61', pr:57 },
  { id:'R42-T048', topic:'Data augmentation · small image set', title:'Explain an error case', summary:'Generated structured error reports connecting record IDs, expected and predicted values, and reason categories.', sha:'58f92e340dad993495878ef996bc1438847288c4', pr:58 },
  { id:'R42-T049', topic:'MobileNet vs ResNet · CIFAR-10', title:'Test an input perturbation', summary:'Checked that record order does not change ID-aligned predictions and that malformed inputs are rejected.', sha:'93f4e035006a8a3207e21b3e43d1e17d92e969a9', pr:59 },
  { id:'R42-T050', topic:'MNIST · MLP from scratch in NumPy', title:'Define a saved-pipeline interface', summary:'Added JSON save/load and inference schema checks, avoiding untrusted pickle loading and rejecting incompatible inputs.', sha:'e65ec86323078d8aff7efa2413dbf1190c11a448', pr:60 }
];
const courseRepo = 'yojith551/DL-Simplified';
const codeUrl = item => `https://github.com/${courseRepo}/blob/${item.sha}/course-labs/${item.id.toLowerCase()}/pipeline.py`;
const prUrl = item => `https://github.com/S-AI-Projects/DL-Simplified/pull/${item.pr}`;
const projects = [
  { title:'Data contracts & evaluation', category:'S&AI COURSEWORK · TASKS 041–045', description:'A set of scoped ML pipeline exercises around trustworthy inputs: schema checks, deterministic data splits, a minimal baseline, metric edge cases and explicit preprocessing. Each task has a linked PR and implementation file.', tasks:['R42-T041','R42-T042','R42-T043','R42-T044','R42-T045'], evidence:'R42-T041', visual:'01' },
  { title:'Reproducible model workflows', category:'S&AI COURSEWORK · TASKS 046–050', description:'Small, verifiable workflow pieces: bounded CPU runs, reproducible configuration, structured error analysis, order-invariance checks and a JSON-based saved pipeline. Synthetic fixtures are used for interface checks, not performance claims.', tasks:['R42-T046','R42-T047','R42-T048','R42-T049','R42-T050'], evidence:'R42-T050', visual:'02' }
];
const skills = [
  { title:'Python & data handling', summary:'Schema validation, pixel normalization and careful record checks.', evidence:'R42-T041 · R42-T045' },
  { title:'Testing & quality checks', summary:'Unit tests for edge cases, split leakage, metric handling and input order.', evidence:'R42-T042 · R42-T044 · R42-T049' },
  { title:'ML fundamentals', summary:'A minimal majority baseline and a bounded tiny classifier exercise.', evidence:'R42-T043 · R42-T046' },
  { title:'Reproducible workflows', summary:'Configuration, error reporting and safe JSON model persistence.', evidence:'R42-T047 · R42-T048 · R42-T050' }
];
const contactEmail = 'yojith551@gmail.com';

const projectGrid = document.querySelector('#project-grid');
projectGrid.innerHTML = projects.map(project => {
  const evidence = contributions.find(item => item.id === project.evidence);
  const taskLinks = project.tasks.map(id => { const item = contributions.find(contribution => contribution.id === id); return `<a href="${prUrl(item)}" target="_blank" rel="noreferrer">${id} ↗</a>`; }).join('');
  return `<article class="project-card work-summary"><div class="project-preview summary-preview summary-${project.visual}" aria-hidden="true"><div class="summary-mark">${project.visual}</div><div class="summary-orbit"></div><span class="summary-code">${project.visual === '01' ? 'validate(data)' : 'pipeline.save()'}</span><span class="summary-label">SCOPED COURSEWORK</span></div><div class="project-content"><div class="project-meta"><span>${project.category}</span><span>COURSEWORK</span></div><h3>${project.title}</h3><p>${project.description}</p><div class="project-tags"><span>PYTHON</span><span>TESTS</span><span>PIPELINES</span></div><div class="task-links">${taskLinks}</div><div class="project-links"><a href="${codeUrl(evidence)}" target="_blank" rel="noreferrer">View code evidence ↗</a><span>Pull requests remain open</span></div></div></article>`;
}).join('');

document.querySelector('#contribution-grid').innerHTML = contributions.map(item => `
  <article class="contribution-card"><div class="contribution-card-top"><span>${item.id}</span><span class="open-pill">OPEN PR</span></div><p class="contribution-topic">${item.topic}</p><h3>${item.title}</h3><p class="contribution-summary">${item.summary}</p><div class="contribution-links"><a href="${prUrl(item)}" target="_blank" rel="noreferrer">PR #${item.pr} ↗</a><a href="${codeUrl(item)}" target="_blank" rel="noreferrer">Implementation ↗</a></div></article>`).join('');

document.querySelector('#skills-grid').innerHTML = skills.map(skill => {
 const evidenceIds = skill.evidence.split(' · ');
 const links = evidenceIds.map(id => { const item = contributions.find(contribution => contribution.id === id); return `<a href="${codeUrl(item)}" target="_blank" rel="noreferrer">${id} ↗</a>`; }).join('');
 return `<article class="skill-evidence-card"><span class="skill-evidence-icon">✳</span><h4>${skill.title}</h4><p>${skill.summary}</p><div class="skill-evidence-links">${links}</div></article>`;
}).join('');

document.querySelector('#year').textContent = new Date().getFullYear();
const progress = document.querySelector('.scroll-progress');
const backTop = document.querySelector('.back-top');
const cursor = document.querySelector('.cursor-bat');
let pointerX = 0, pointerY = 0, lastX = 0, lastY = 0;
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
  backTop.classList.toggle('visible', scrollY > 500);
}, { passive: true });
backTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
if (matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', event => { pointerX = event.clientX; pointerY = event.clientY; cursor.style.left = `${pointerX}px`; cursor.style.top = `${pointerY}px`; });
  document.querySelectorAll('a,button').forEach(el => { el.addEventListener('pointerenter', () => cursor.classList.add('is-hover')); el.addEventListener('pointerleave', () => cursor.classList.remove('is-hover')); });
  function cursorTilt() { const dx = pointerX - lastX, dy = pointerY - lastY; if (Math.abs(dx) + Math.abs(dy) > 1) cursor.style.rotate = `${Math.max(-20, Math.min(20, dx * .35))}deg`; lastX = pointerX; lastY = pointerY; requestAnimationFrame(cursorTilt); }
  requestAnimationFrame(cursorTilt);
}
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); }));
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav a')];
const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`)); } }), { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('revealed'); revealObserver.unobserve(entry.target); } }), { threshold: .12 });
document.querySelectorAll('.section-label,.section-intro,.about-grid,.timeline-item,.achievement-band,.learn-card,.skill-evidence-card,.contribution-card,.goals-row,.project-card,.project-note,.interest-card,.contact-layout').forEach(el => { el.classList.add('reveal'); revealObserver.observe(el); });
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!contactEmail) { document.querySelector('#form-note').innerHTML = 'To activate this form, add your real email address to <code>contactEmail</code> in <code>script.js</code>.'; document.querySelector('#form-note').style.color = 'var(--brown)'; return; }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Hello from ${data.get('name')}`);
  const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`);
  location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
});

const roles = ['Computer Science Student', 'Aspiring Software Engineer', 'Python Learner', 'Technology Enthusiast'];
const roleEl = document.querySelector('#typed-role');
let roleIndex = 0, charIndex = roles[0].length, deleting = false;
function typeRole() {
  const word = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  roleEl.textContent = word.slice(0, charIndex);
  let delay = deleting ? 42 : 75;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1450; }
  else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 300; }
  setTimeout(typeRole, delay);
}
setTimeout(typeRole, 1800);
