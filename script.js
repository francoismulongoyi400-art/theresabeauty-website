const IMAGE_BASE = 'assets/';
const whatsappNumber = '27747283159';

const services = [
  {name:'Knotless Braids', description:'Lightweight, seamless braids designed for effortless movement.', price:'Starting price — confirm', image:'style-long-braids.jpg'},
  {name:'Stitch Braids', description:'Clean, graphic parts and polished lines with lasting definition.', price:'Starting price — confirm', image:'style-stitch.jpg'},
  {name:'Box Braids', description:'A timeless protective style tailored to your preferred length.', price:'Starting price — confirm', image:'style-feed-in.jpg'},
  {name:'Goddess Braids', description:'Soft texture, movement and a little more romance in every braid.', price:'Starting price — confirm', image:'style-beaded.jpg'},
  {name:'Cornrows', description:'Sculpted, close-to-the-scalp artistry for a refined finish.', price:'Starting price — confirm', image:'style-cornrows.jpg'},
  {name:'Crochet Hairstyles', description:'Fullness and versatility with a beautiful, considered finish.', price:'Starting price — confirm', image:'style-bun.jpg'},
  {name:'Ponytail Hairstyles', description:'A polished lift for celebrations, events and everyday confidence.', price:'Starting price — confirm', image:'style-straightup.jpg'},
  {name:'Other Beauty Services', description:'Have another vision? Tell us what you have in mind.', price:'Price on enquiry', image:'style-braided-bun.jpg'}
];

const gallery = [
  {title:'Signature knotless detail', image:'style-long-braids.jpg'},
  {title:'Sculpted stitch design', image:'style-stitch.jpg'},
  {title:'Beaded braid finish', image:'style-beaded.jpg'},
  {title:'Braided bun', image:'style-braided-bun.jpg'},
  {title:'Feed-in pattern', image:'style-feed-in.jpg'},
  {title:'Cornrow artistry', image:'style-cornrows.jpg'}
];

const imageUrl = (file) => IMAGE_BASE + file;
const highlightList = document.querySelector('#highlight-list');
const serviceGrid = document.querySelector('#service-grid');
const galleryGrid = document.querySelector('#gallery-grid');
const serviceSelect = document.querySelector('#service-select');

services.slice(0, 3).forEach((service) => {
  highlightList.insertAdjacentHTML('beforeend', `<div class="highlight-card"><img src="${imageUrl(service.image)}" alt="${service.name}" /><div><strong>${service.name}</strong><small>${service.price}</small></div></div>`);
});

services.forEach((service) => {
  serviceGrid.insertAdjacentHTML('beforeend', `<article class="service-card reveal"><div class="service-card-image" style="background-image:url('${imageUrl(service.image)}')" role="img" aria-label="${service.name} hairstyle"></div><div class="service-card-body"><h3>${service.name}</h3><p>${service.description}</p><div class="service-meta"><span>${service.price}</span><a class="card-book" href="#booking" data-service="${service.name}">Book now ↗</a></div></div></article>`);
  serviceSelect.insertAdjacentHTML('beforeend', `<option value="${service.name}">${service.name}</option>`);
});

gallery.forEach((item) => {
  galleryGrid.insertAdjacentHTML('beforeend', `<figure class="gallery-item reveal"><img src="${imageUrl(item.image)}" alt="${item.title}" loading="lazy" /><figcaption class="gallery-caption">${item.title}</figcaption></figure>`);
});

document.addEventListener('click', (event) => {
  const bookLink = event.target.closest('[data-service]');
  if (bookLink) {
    serviceSelect.value = bookLink.dataset.service;
  }
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

document.querySelector('#booking-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    'Hello Theresa Beauty Parlour, I would like to submit a booking request.',
    '',
    `Name: ${data.get('fullName')}`,
    `Phone: ${data.get('phone')}`,
    `Email: ${data.get('email') || 'Not provided'}`,
    `Preferred service: ${data.get('service')}`,
    `Preferred date: ${data.get('date')}`,
    `Preferred time: ${data.get('time')}`,
    `Additional notes: ${data.get('notes') || 'None'}`,
    '',
    'I understand that this is a request and that the salon must confirm availability.'
  ].join('\n');
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: .12});
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
