$(document).ready(function() {
  const $banner = $('#banner');
  const $cards = $banner.find('.imgcard1'); 

  function checkVisibility() {
    const windowTop = $(window).scrollTop();
    const windowBottom = windowTop + $(window).height();
    const bannerTop = $banner.offset().top;
    const bannerBottom = bannerTop + $banner.outerHeight();

    
    if (bannerBottom > windowTop + ($(window).height() * 0.3) && bannerTop < windowBottom) {
      $cards.addClass('visible');
    } else {
      $cards.removeClass('visible');
    }
  }

 
  $(window).on('scroll resize', checkVisibility);
  checkVisibility(); 
});


// Timeline for smooth card animation
gsap.from(".card1", {
  duration: 1,
  y: -100,          // উপরের দিক থেকে আসবে
  opacity: 0,       // শুরুতে ফেড আউট
  ease: "power3.out",
  stagger: 0.2      // একটার পর একটা আসবে
});

// Optional: hover এ হালকা glow বা pulse effect
const cards = document.querySelectorAll(".card1");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, { scale: 1.03, boxShadow: "0 8px 25px rgba(0,0,0,0.3)", duration: 0.3 });
  });
  card.addEventListener("mouseleave", () => {
    gsap.to(card, { scale: 1, boxShadow: "0 1px 8px rgba(217,10,20,0.12)", duration: 0.3 });
  });
});
// JS
window.addEventListener('scroll', function() {
    const element = document.querySelector('.animate-left');
    const position = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.2;

    if (position < screenPosition) {
        element.classList.add('show');
    }
});
// JS for scroll animations
function scrollAnimate() {
    const elements = document.querySelectorAll('.animate-bottom, .animate-right');
    const windowHeight = window.innerHeight;

    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        if (position < windowHeight / 1.2) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', scrollAnimate);
window.addEventListener('load', scrollAnimate); // page load eo check korbe
