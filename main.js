const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const header=$('header'),menu=$('#menu');
function toggle(open){
 header.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggle(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && header.classList.contains('open')){toggle(false);menu.focus()}});
header.addEventListener('focusout',e=>{if(!header.contains(e.relatedTarget))toggle(false)});
function fix(){header.classList.toggle('solid',scrollY>40)}
fix();addEventListener('scroll',fix,{passive:true});
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const slides = all('.slides picture');
const captions = ['La costa', 'Las parcelas', 'La entrada'];
const playback = $('#playback');
const caption = $('.cover .controls span');
const duration = 6000;
let slide = 0, timer, progress;
let playing = !motion.matches;
let inView = true;

function schedule() {
  clearTimeout(timer);
  progress?.cancel();
  playback.classList.toggle('paused', !playing);
  playback.setAttribute('aria-label', playing ? 'Pausar presentación' : 'Reproducir presentación');
  caption.setAttribute('aria-live', playing ? 'off' : 'polite');
  if (!playing || document.hidden || !inView) return;
  if (!motion.matches) {
    progress = $('.track i').animate?.(
      [{transform:'scaleX(0)'}, {transform:'scaleX(1)'}],
      {duration, fill:'forwards'}
    );
  }
  timer = setTimeout(() => showSlide(1), duration);
}
function showSlide(step) {
  slide = (slide + step + slides.length) % slides.length;
  slides.forEach((picture, i) => {
    picture.classList.toggle('show', i === slide);
    picture.setAttribute('aria-hidden', String(i !== slide));
  });
  caption.textContent = captions[slide];
  schedule();
}
playback.onclick = () => {playing = !playing; schedule()};
all('.cover [data-step]').forEach(button => {
  button.onclick = () => showSlide(Number(button.dataset.step));
});
document.addEventListener('visibilitychange', schedule);
motion.addEventListener('change', () => {
  if (motion.matches) playing = false;
  schedule();
});
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .15;
    schedule();
  }, {threshold: .15}).observe($('.hero'));
}
showSlide(0);
const gallery=all('.gallery a'), dialog=$('dialog');
let photo;
function display(n){
 photo=(n+gallery.length)%gallery.length;
 const link=gallery[photo],img=$('dialog img');
 img.src=link.href;img.alt=link.querySelector('img').alt;
 $('dialog span').textContent=img.alt;
}
all('.gallery a,.lodging-detail a').forEach(a=>a.onclick=e=>{
 const n=gallery.findIndex(x=>x.href===a.href);
 if(n<0||!dialog.showModal||e.ctrlKey||e.metaKey)return;
 e.preventDefault();display(n);dialog.showModal();
});
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
all('dialog .controls button').forEach((b,i)=>b.onclick=()=>display(photo+(i?1:-1)));
dialog.onkeydown=e=>{if(e.key==='ArrowLeft')display(photo-1);if(e.key==='ArrowRight')display(photo+1)};

// Animate on entry only. Content stays readable even if JavaScript is unavailable.
if ('IntersectionObserver' in window) {
  const targets = [
    '.story > *', '.feature > *', '.band .eyebrow', '.band h2',
    '.services article', '#entorno > .eyebrow', '.head', '.trio article',
    '.outdoors article', '#galeria > .eyebrow', '.gallery figure',
    '.guestbook > *', '.prep > *', '.location-inner > *'
  ];
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting);
    visible.sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top);
    visible.forEach(({target}, index) => {
      observer.unobserve(target);
      if (motion.matches || target.matches(':focus-within')) return;
      target.style.setProperty('--delay', Math.min(index, 3)*85 + 'ms');
      target.classList.add('arrive');
      target.addEventListener('animationend', () => target.classList.remove('arrive'), {once:true});
    });
  }, {rootMargin:'0px 0px -32px 0px', threshold:0.03});
  all(targets.join(',')).forEach(el => observer.observe(el));
}

const guestQuotes = all('#guest-quotes figure');
const reviewNav = $('.review-nav');
if (reviewNav && guestQuotes.length > 1) {
  let current = 0;
  const counter = reviewNav.querySelector('span');
  function showReview(index) {
    current = (index + guestQuotes.length) % guestQuotes.length;
    guestQuotes.forEach((quote, i) => quote.classList.toggle("quote-hidden", i !== current));
    counter.textContent = (current + 1) + ' de ' + guestQuotes.length;
  }
  reviewNav.querySelectorAll('button').forEach((button, i) => {
    button.addEventListener('click', () => showReview(current + (i ? 1 : -1)));
  });
  $('#guest-quotes').classList.add('interactive');
  showReview(0);
  reviewNav.hidden = false;
}
