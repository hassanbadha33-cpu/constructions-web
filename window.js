  const featureBoxes = document.querySelectorAll('.feature-box');

  const showFeatures = () => {
    featureBoxes.forEach(box => {
      const boxTop = box.getBoundingClientRect().top;
      const triggerPoint = window.innerHeight - 100;

      if (boxTop < triggerPoint) {
        box.classList.add('show');
      }
    });
  };

  window.addEventListener('scroll', showFeatures);
  showFeatures();



  
  const serviceCards = document.querySelectorAll(".service-card");

  window.addEventListener("scroll", () => {
    serviceCards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      if (cardTop < window.innerHeight - 100) {
        card.classList.add("show");
      }
    });
  });





  // const openVideo = document.getElementById("openVideo");
  // const videoModal = document.getElementById("videoModal");
  // const closeVideo = document.querySelector(".close-video");
  // const youtubeFrame = document.getElementById("youtubeFrame");

  // const youtubeURL = "https://www.youtube.com/embed/VIDEO_ID?autoplay=1";

  // openVideo.onclick = () => {
  //   youtubeFrame.src = youtubeURL;
  //   videoModal.style.display = "flex";
  // };

  // closeVideo.onclick = () => {
  //   videoModal.style.display = "none";
  //   youtubeFrame.src = "";
  // };




  // const counters = document.querySelectorAll(".counter");
  // let started = false;

  // function runCounters() {
  //   counters.forEach(counter => {
  //     const target = +counter.dataset.target;
  //     let count = 0;
  //     const speed = target / 200;

  //     const updateCount = () => {
  //       if (count < target) {
  //         count += speed;
  //         counter.innerText = Math.floor(count).toLocaleString();
  //         requestAnimationFrame(updateCount);
  //       } else {
  //         counter.innerText = target.toLocaleString();
  //       }
  //     };

  //     updateCount();
  //   });
  // }

  // window.addEventListener("scroll", () => {
  //   const section = document.querySelector(".about-counter-section");
  //   const sectionTop = section.getBoundingClientRect().top;

  //   if (sectionTop < window.innerHeight - 100 && !started) {
  //     runCounters();
  //     started = true;
  //   }
  // });


document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");
  let started = false;

  const startCounting = () => {
    if (started) return;
    started = true;

    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      const speed = 200;
      const increment = target / speed;

      let count = 0;

      const updateCount = () => {
        count += increment;
        if (count < target) {
          counter.innerText = Math.floor(count).toLocaleString();
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = target.toLocaleString();
        }
      };

      updateCount();
    });
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounting();
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });

  observer.observe(document.querySelector(".counter"));
});






const projectCards = document.querySelectorAll('.project-card');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

projectCards.forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = "0.6s ease";
  observer.observe(card);
});





const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');
let index = 0;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  slides[i].classList.add('active');
  dots[i].classList.add('active');

  document.querySelector('.testimonial-wrapper').style.transform =
    `translateX(-${i * 100}%)`;
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    index = i;
    showSlide(index);
  });
});

setInterval(() => {
  index++;
  if (index >= slides.length) index = 0;
  showSlide(index);
}, 5000);




const openBtn = document.getElementById("openQuote");
const modal = document.getElementById("quoteModal");
const closeBtn = document.getElementById("closeQuote");

openBtn.addEventListener("click", function (e) {
  e.preventDefault();
  modal.classList.add("active");
});

closeBtn.addEventListener("click", function () {
  modal.classList.remove("active");
});

// Close when clicking outside modal
modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});

document.getElementById("quoteForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const first = firstName.value.trim();
  const last = lastName.value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = phone.value.trim();
  const service = service.value;
  const msg = message.value.trim();

  if (!first || !last || !email || !phone || !service || !msg) {
    alert("Please fill all fields correctly.");
    return;
  }

  if (!email.includes("@")) {
    alert("Please enter a valid email address.");
    return;
  }

  sendEmail();
});

