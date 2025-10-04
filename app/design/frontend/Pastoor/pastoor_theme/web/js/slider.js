/* =====================================
   slider.js
   ===================================== */
document.addEventListener('DOMContentLoaded', function(){
  const slides = document.querySelectorAll('.sale-slider .slide');
  const prev = document.querySelector('.slider-prev');
  const next = document.querySelector('.slider-next');
  let current = 0;

  function showSlide(index){
    slides.forEach((s)=>{ s.classList.remove('active'); const content=s.querySelector('.slide-content'); if(content){content.querySelectorAll('*').forEach(el=>el.style.animation='');} });
    const activeSlide = slides[index]; activeSlide.classList.add('active');
    const content = activeSlide.querySelector('.slide-content');
    if(content){content.querySelectorAll('*').forEach(el=>{ el.offsetWidth; el.style.animation= el.tagName.toLowerCase()==='h2'?'fadeInUp 1s ease forwards 0.3s':el.tagName.toLowerCase()==='p'?'fadeInUp 1s ease forwards 0.6s':'fadeInUp 1s ease forwards 0.9s'; });}
  }

  function nextSlide(){ current=(current+1)%slides.length; showSlide(current);}
  function prevSlideFunc(){ current=(current-1+slides.length)%slides.length; showSlide(current);}

  showSlide(current);
  let autoSlide=setInterval(nextSlide,5000);

  next.addEventListener('click',()=>{ nextSlide(); clearInterval(autoSlide); autoSlide=setInterval(nextSlide,5000); });
  prev.addEventListener('click',()=>{ prevSlideFunc(); clearInterval(autoSlide); autoSlide=setInterval(nextSlide,5000); });

  const hamburger = document.querySelector('.hamburger');
  const offcanvas = document.querySelector('.offcanvas-menu');
  const closeOff = document.querySelector('.close-offcanvas');
  hamburger.addEventListener('click',()=>{offcanvas.classList.add('open');});
  closeOff.addEventListener('click',()=>{offcanvas.classList.remove('open');});
});
