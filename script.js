// ===== HERO SLIDER =====
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function goToSlide(n) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = n;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function nextSlide() {
  goToSlide((currentSlide + 1) % slides.length);
}

setInterval(nextSlide, 5000);

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  // Scroll to top button
  const scrollBtn = document.getElementById('scrollTop');
  if (window.scrollY > 400) {
    scrollBtn.classList.add('visible');
  } else {
    scrollBtn.classList.remove('visible');
  }
});

// ===== MOBILE MENU =====
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('open');
}

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ===== GALLERY FILTER =====
function filterGallery(category, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.gallery-item').forEach(item => {
    if (category === 'all' || item.classList.contains(category)) {
      item.classList.remove('hidden');
      item.style.animation = 'fadeIn 0.4s ease';
    } else {
      item.classList.add('hidden');
    }
  });
}

// ===== LIGHTBOX =====
function openLightbox(el) {
  const img = el.querySelector('img');
  document.getElementById('lightboxImg').src = img.src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// ===== TESTIMONIALS SLIDER =====
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function showTestimonial(n) {
  testimonials[currentTestimonial].classList.remove('active');
  currentTestimonial = (n + testimonials.length) % testimonials.length;
  testimonials[currentTestimonial].classList.add('active');
}

function nextTestimonial() { showTestimonial(currentTestimonial + 1); }
function prevTestimonial() { showTestimonial(currentTestimonial - 1); }

setInterval(nextTestimonial, 6000);

// ===== BOOKING FORM =====
function submitForm(e) {
  e.preventDefault();
  const form = document.getElementById('bookingForm');
  const inputs = form.querySelectorAll('input, select, textarea');
  
  const name = inputs[0].value;
  const phone = inputs[1].value;
  const eventType = inputs[2].value;
  const date = inputs[3].value;
  const pkg = inputs[4].value;
  const message = inputs[5].value;

  const text = `🙏 *New Booking Request — Shri Ram Tent House*

👤 *Name:* ${name}
📞 *Phone:* ${phone}
🎉 *Event Type:* ${eventType}
📅 *Event Date:* ${date}
💰 *Package:* ${pkg || 'Not selected'}
📝 *Message:* ${message || 'No special requirements'}

_Sent from shrirамtenthouse website_`;

  const encoded = encodeURIComponent(text);
  window.open(`https://wa.me/919814893718?text=${encoded}`, '_blank');

  // Show success message
  form.style.display = 'none';
  document.getElementById('successMsg').style.display = 'block';
  setTimeout(() => {
    form.style.display = 'block';
    document.getElementById('successMsg').style.display = 'none';
    form.reset();
  }, 5000);
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .pricing-card, .gallery-item, .about-grid, .testimonial-card').forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = 'var(--maroon)';
    }
  });
});

// ===== LANGUAGE SWITCHER =====
function setLang(lang) {
  document.getElementById('btnEn').classList.toggle('active', lang === 'en');
  document.getElementById('btnHi').classList.toggle('active', lang === 'hi');

  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (text) el.innerHTML = text;
  });

  // Services section
  const services = {
    en: [
      { icon: '🏕️', title: 'Wedding Tent Setup', desc: 'Majestic shamianas and royal tents with elegant draping, floral arches, and premium fabric for your dream wedding.' },
      { icon: '🌸', title: 'Party Decorations', desc: 'Stunning balloon setups, floral arrangements, themed backdrops, and table centerpieces for every occasion.' },
      { icon: '💡', title: 'Lighting & Sound', desc: 'Fairy lights, LED setups, chandeliers, and professional sound systems to set the perfect ambiance.' },
      { icon: '🍽️', title: 'Catering Setup', desc: 'Complete catering arrangement including food stalls, serving counters, crockery, and buffet setups.' },
      { icon: '🎭', title: 'Stage & Furniture', desc: 'Grand stages, mandap setups, royal seating arrangements, and premium furniture for every event type.' },
      { icon: '📸', title: 'Photo Booth Setup', desc: 'Customized photo booth corners with props, floral walls, and neon signs for perfect event memories.' }
    ],
    hi: [
      { icon: '🏕️', title: 'वेडिंग टेंट सेटअप', desc: 'आपकी सपनों की शादी के लिए शानदार शामियाने, शाही तंबू, फूलों की सजावट और प्रीमियम कपड़े।' },
      { icon: '🌸', title: 'पार्टी सजावट', desc: 'हर अवसर के लिए शानदार गुब्बारे, फूलों की व्यवस्था, थीम बैकड्रॉप और टेबल सेंटरपीस।' },
      { icon: '💡', title: 'लाइटिंग और साउंड', desc: 'परफेक्ट माहौल के लिए फेयरी लाइट्स, LED सेटअप, झूमर और प्रोफेशनल साउंड सिस्टम।' },
      { icon: '🍽️', title: 'कैटरिंग सेटअप', desc: 'फूड स्टॉल, सर्विंग काउंटर, क्रॉकरी और बुफे सेटअप सहित पूर्ण कैटरिंग व्यवस्था।' },
      { icon: '🎭', title: 'स्टेज और फर्नीचर', desc: 'हर इवेंट के लिए भव्य स्टेज, मंडप सेटअप, शाही बैठने की व्यवस्था और प्रीमियम फर्नीचर।' },
      { icon: '📸', title: 'फोटो बूथ सेटअप', desc: 'परफेक्ट यादों के लिए प्रॉप्स, फ्लोरल वॉल और नियॉन साइन के साथ कस्टमाइज्ड फोटो बूथ।' }
    ]
  };

  const cards = document.querySelectorAll('.service-card');
  services[lang].forEach((s, i) => {
    if (cards[i]) {
      cards[i].querySelector('h3').textContent = s.title;
      cards[i].querySelector('p').textContent = s.desc;
    }
  });

  // Section headers
  const sections = {
    en: {
      servicesSub: 'What We Offer', servicesH2: 'Our Premium Services',
      gallerySub: 'Our Work', galleryH2: 'Event Gallery',
      pricingSub: 'Our Packages', pricingH2: 'Pricing Plans',
      testimonialsSub: 'What Clients Say', testimonialsH2: 'Customer Reviews',
      bookingSub: 'Get In Touch', bookingH2: 'Book Your Event',
      contactH3: 'Contact Us Directly',
      callLabel: 'Call Us — Sunny Sabharwal', waLabel: 'WhatsApp — Sunny Sabharwal',
      locLabel: 'Location', hoursLabel: 'Working Hours', hoursVal: 'Mon - Sun: 9:00 AM - 8:00 PM'
    },
    hi: {
      servicesSub: 'हम क्या प्रदान करते हैं', servicesH2: 'हमारी प्रीमियम सेवाएं',
      gallerySub: 'हमारा काम', galleryH2: 'इवेंट गैलरी',
      pricingSub: 'हमारे पैकेज', pricingH2: 'मूल्य योजनाएं',
      testimonialsSub: 'ग्राहक क्या कहते हैं', testimonialsH2: 'ग्राहक समीक्षाएं',
      bookingSub: 'संपर्क करें', bookingH2: 'अपना इवेंट बुक करें',
      contactH3: 'सीधे संपर्क करें',
      callLabel: 'कॉल करें — सनी सभरवाल', waLabel: 'व्हाट्सएप — सनी सभरवाल',
      locLabel: 'स्थान', hoursLabel: 'कार्य समय', hoursVal: 'सोम - रवि: सुबह 9 बजे - शाम 8 बजे'
    }
  };

  const t = sections[lang];
  const allSubs = document.querySelectorAll('.section-sub');
  const allH2 = document.querySelectorAll('.section-header h2');

  // Services
  if (allSubs[1]) allSubs[1].textContent = t.servicesSub;
  if (allH2[1]) allH2[1].textContent = t.servicesH2;
  // Gallery
  if (allSubs[2]) allSubs[2].textContent = t.gallerySub;
  if (allH2[2]) allH2[2].textContent = t.galleryH2;
  // Pricing
  if (allSubs[3]) allSubs[3].textContent = t.pricingSub;
  if (allH2[3]) allH2[3].textContent = t.pricingH2;
  // Testimonials
  if (allSubs[4]) allSubs[4].textContent = t.testimonialsSub;
  if (allH2[4]) allH2[4].textContent = t.testimonialsH2;
  // Booking
  if (allSubs[5]) allSubs[5].textContent = t.bookingSub;
  if (allH2[5]) allH2[5].textContent = t.bookingH2;

  // Offer banner
  const banner = document.getElementById('offerBanner');
  if (banner) {
    const bannerTexts = {
      en: '🎉 Special Festival Offer: 20% OFF on all bookings this season!',
      hi: '🎉 विशेष त्योहार ऑफर: इस सीजन सभी बुकिंग पर 20% छूट!'
    };
    banner.childNodes[0].textContent = bannerTexts[lang] + ' ';
  }

  // Footer
  const footerP = document.querySelector('.footer-brand p');
  if (footerP) {
    footerP.textContent = lang === 'hi'
      ? 'दशकों से आपके आयोजनों को भव्य और यादगार बनाते हैं। पूरे क्षेत्र में 1000+ परिवारों का विश्वास।'
      : 'Making your events grand and memorable since decades. Trusted by 1000+ families across the region.';
  }
}
