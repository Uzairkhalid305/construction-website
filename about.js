document.addEventListener("DOMContentLoaded", function() {
  // Toggle Menu for Mobile
  document.getElementById("menu-toggle").addEventListener("click", function() {
    document.querySelector(".navbar ul").classList.toggle("active");
  });
  

  // move left and right
  const slides = document.querySelectorAll('.testimonial-slide');
  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (i === index) slide.classList.add('active');
    });
  }

  document.querySelector('.arrow.left').addEventListener('click', () => {
    current = (current === 0) ? slides.length - 1 : current - 1;
    showSlide(current);
  });

  document.querySelector('.arrow.right').addEventListener('click', () => {
    current = (current === slides.length - 1) ? 0 : current + 1;
    showSlide(current);
  });

  // Show first slide on load
  showSlide(current);
});
