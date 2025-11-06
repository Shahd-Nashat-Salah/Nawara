// NawaraCraft — Luxury Interactions
document.addEventListener('DOMContentLoaded', function(){
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  
  if (toggle) {
    toggle.addEventListener('click', ()=>{
      links.classList.toggle('show');
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.addEventListener('click', ()=>{
      if (links) links.classList.remove('show');
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1 && href.startsWith('#')){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) {
          el.scrollIntoView({behavior:'smooth', block:'start'});
        }
      }
    });
  });

  // Scroll reveal animation (IntersectionObserver)
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
      }
    });
  },{threshold:0.1});

  // Observe all reveal elements
  document.querySelectorAll('.reveal').forEach(el=>{
    observer.observe(el);
  });

  // Scroll-to-top button
  const scrollToTopBtn = document.getElementById('scrollToTop');
  
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 400){
      scrollToTopBtn.classList.add('show');
    } else {
      scrollToTopBtn.classList.remove('show');
    }
  });

  scrollToTopBtn.addEventListener('click', ()=>{
    window.scrollTo({top: 0, behavior: 'smooth'});
  });

  // Elegant header on scroll
  const header = document.querySelector('header');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 50){
      header.classList.add('shadow-md');
    } else {
      header.classList.remove('shadow-md');
    }
  });
});
