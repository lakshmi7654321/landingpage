
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href'); 
    if (targetId && targetId.startsWith("#")) {
      e.preventDefault();

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }

      const navMenu = document.querySelector('.nav-menu');
      navMenu.classList.remove('show');
    }
  });
});

function scrollToCourses() {
  const coursesSection = document.getElementById("courses");
  if (coursesSection) {
    coursesSection.scrollIntoView({ behavior: "smooth" });
  }
}

const menuToggle = document.querySelector('.menu-toggle');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.toggle('show');
  });
}
function scrollTestimonials(direction) {
  const container = document.getElementById("testimonialContainer");
  const scrollAmount = 120; 
  container.scrollBy({
    left: direction * scrollAmount,
    behavior: "smooth"
  });
}


