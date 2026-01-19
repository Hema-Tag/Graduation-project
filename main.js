/* ==================== Team Members Data Array ==================== */
const teamMembers = [
  {
    name: "Ibrahim Tag",
    role: "Survey Project",
    description:
      "عمل رفع مساحي للطريق وعمل القطاع الافقي للطريق وعمل بورتفوليو للمشروع.",
    image: "img/team group/ibrahim-tag.webp",
    social: {
      facebook: "https://www.facebook.com/ibrahim.tag.965/",
      instagram: "https://www.instagram.com/ibrahim_tag_965",
    },
  },
  {
    name: "Abdo AbdelAtty",
    role: "Survey Project",
    description: "عمل رفع مساحي للطريق وعمل كوريدور للطريق.",
    image: "img/team group/abdo-abdelatty.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Abo Bakr",
    role: "Survey Project",
    description:
      "تصميم القطاع الرأسي للطريق وتصميم الميل الطولي للمسار وتجهيز لوحات المشروع وشرح تنفيذ اعمال الطرق في الموقع واختبارات الصلاحية للموارد وعمل رفع مساحي للطريق.",
    image: "img/team group/Abo-Bakr.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Abo Elhassan Mohamed",
    role: "Survey Project",
    description:
      "عمل رفع مساحي للطريق وعمل القطاع الافقي للطريق وعمل كتاب للمشروع.",
    image: "img/team group/Abo-Elhassan-mohamed.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Ahmed Abdelghaffar",
    role: "Survey Project",
    description:
      "عمل رفع مساحي للطريق وعمل القطاع الافقي للطريق وعمل كتاب للمشروع.",
    image: "img/team group/ahmed-abdou.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Ahmed Adel",
    role: "Survey Project",
    description: "عمل رفع مساحي للطريق وعمل كروس سيكشن للطريق.",
    image: "img/team group/ahmed-adel.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Ammar Kamal",
    role: "Survey Project",
    description: "عمل رفع مساحي للطريق وعمل كوريدور للطريق.",
    image: "img/team group/ammar-kamal.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Eslam Barakat",
    role: "Survey Project",
    description:
      "حساب كميات الحفر والردم للطريق وعمل تصميم مودلينج ونموذج محاكاة للواقع.",
    image: "img/team group/eslam-barakat.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Hemdan El Sheikh",
    role: "Survey Project",
    description:
      "حساب كميات الحفر والردم للطريق وعمل تصميم مودلينج ونموذج محاكاة للواقع.",
    image: "img/team group/hemdan-elsheikh.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Moustafa Kasem",
    role: "Survey Project",
    description: "عمل رفع مساحي للطريق وعمل كروس سيكشن للطريق.",
    image: "img/team group/mostafa-kasem.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Hamed Mohamed",
    role: "Survey Project",
    description: "عمل كروس سيكشن للطريق.",
    image: "img/team group/Hamed-Mohamed.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Moustafa Mahmoud",
    role: "Survey Project",
    description: "عمل قطاع افقي للطريق.",
    image: "img/team group/moustafa-mahmoud.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Omar Ahmed",
    role: "Survey Project",
    description: "عمل الرفع المساحي للطريق وادخال البيانات وعمل تعريف للسطح.",
    image: "img/team group/omar-ahmed.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Ahmed Mahmoud",
    role: "Survey Project",
    description: "عمل الرفع المساحي للطريق وادخال البيانات وعمل تعريف للسطح.",
    image: "img/team group/Ahmed-Mahmoud.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Tarek Kamal",
    role: "Survey Project",
    description: "عمل رفع مساحي للطريق وعمل كوريدور للطريق.",
    image: "img/team group/tarek-kamal.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Youssef Mohamed",
    role: "Survey Project",
    description:
      "عمل رفع مساحي للطريق وعمل نموذج موديلينج للطريق بواسطة برنامج الارك برو.",
    image: "img/team group/Youssef-Mohamed.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Basha Refa3y",
    role: "Survey Project",
    description: "حساب كميات الحفر والردم للطريق.",
    image: "img/team group/Basha-Refaey.webp",
    social: { facebook: "#", instagram: "#" },
  },
  {
    name: "Ziad Hosney",
    role: "Survey Project",
    description: "عمل الرفع المساحي للطريق وادخال البيانات وعمل تعريف للسطح.",
    image: "img/team group/ziad-zaza.webp",
    social: { facebook: "#", instagram: "#" },
  },
];
/* ==================== Screen Shots Array ==================== */
const screenshotsData = [];

function initScreenShots() {
  const wrapper = document.getElementById("screenssWrapper");
  if (!wrapper) return;

  wrapper.innerHTML = "";
  screenshotsData.length = 0; // تنظيف المصفوفة

  for (let i = 1; i <= 10; i++) {
    const imgSrc = `./img/screenshots/screen-${i}.png`;

    // إضافة بيانات الصورة للمصفوفة
    screenshotsData.push({
      src: imgSrc,
      width: 1920, // غيّر دي حسب عرض صورك الحقيقي
      height: 1080, // غيّر دي حسب ارتفاع صورك الحقيقي
      alt: `لقطة شاشة ${i}`,
    });

    wrapper.innerHTML += `
      <div class="swiper-slide">
        <img 
          src="${imgSrc}" 
          loading="lazy" 
          decoding="async" 
          alt="screen ${i}" 
          class="screenShots-img"
          data-index="${i - 1}"
        >
      </div>`;
  }

  // تفعيل الـ Pop-up بعد إضافة الصور
  initPhotoSwipe();
}

/* ==================== PhotoSwipe Pop-up ==================== */
function initPhotoSwipe() {
  setTimeout(() => {
    const images = document.querySelectorAll(".screenShots-img");

    images.forEach((img) => {
      img.addEventListener("click", () => {
        const index = parseInt(img.getAttribute("data-index"));
        openPhotoSwipe(index);
      });

      img.style.cursor = "pointer";
    });
  }, 500);
}

async function openPhotoSwipe(index) {
  if (typeof PhotoSwipe === "undefined") {
    await loadPhotoSwipeLibrary();
  }

  const items = screenshotsData.map((item) => ({
    src: item.src,
    width: item.width,
    height: item.height,
    alt: item.alt,
  }));

  const options = {
    index: index,
    bgOpacity: 0.95,
    showHideAnimationType: "zoom",
    closeTitle: "إغلاق (Esc)",
    zoomTitle: "تكبير",
    arrowPrevTitle: "السابق",
    arrowNextTitle: "التالي",
    showAnimationDuration: 333,
    hideAnimationDuration: 333,
  };

  const pswp = new PhotoSwipe({
    dataSource: items,
    ...options,
  });

  pswp.init();
}

function loadPhotoSwipeLibrary() {
  return new Promise((resolve, reject) => {
    if (typeof PhotoSwipe !== "undefined") {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/photoswipe/5.4.4/umd/photoswipe.umd.min.js";
    script.onload = () => {
      const lightboxScript = document.createElement("script");
      lightboxScript.src =
        "https://cdnjs.cloudflare.com/ajax/libs/photoswipe/5.4.4/umd/photoswipe-lightbox.umd.min.js";
      lightboxScript.onload = resolve;
      lightboxScript.onerror = reject;
      document.head.appendChild(lightboxScript);
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

/* ==================== Mobile Menu ==================== */
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
    document.body.style.overflow = navLinks.classList.contains("active")
      ? "hidden"
      : "auto";
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
      document.body.style.overflow = "auto";
    });
  });
}

/* ==================== Smooth Scroll for Navigation Links ==================== */
document.querySelectorAll('.nav-links a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
      if (hamburger) hamburger.classList.remove("active");
      if (navLinks) navLinks.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });
});

/* ==================== Rendering Team Members Cards ==================== */
function renderMembers() {
  const wrapper = document.getElementById("membersWrapper");
  if (!wrapper) return;
  wrapper.innerHTML = "";

  teamMembers.forEach((member) => {
    const socialHTML = Object.keys(member.social)
      .map((platform) => {
        const icon = platform === "facebook" ? "bxl-facebook" : "bxl-instagram";
        return `<a href="${member.social[platform]}" target="_blank"><i class='bx ${icon}'></i></a>`;
      })
      .join("");

    wrapper.innerHTML += `
      <div class="swiper-slide">
        <div class="team-member text-center p-4">
          <div class="member-image mx-auto mb-4 rounded-circle overflow-hidden" style="width: 150px; height: 150px;">
            <img src="${member.image}" loading="lazy" decoding="async" alt="${member.name}" class="w-100 h-100 object-cover">
          </div>
          <h3 class="h5 member-name">${member.name}</h3>
          <p class="small member-role">${member.role}</p>
          <p class="small member-description">${member.description}</p>
          <div class="member-social mt-3">${socialHTML}</div>
        </div>
      </div>`;
  });
}

/* ==================== Generating Book Pages ==================== */
function initBookPages() {
  const wrapper = document.getElementById("swiperRoll");
  if (!wrapper) return;
  wrapper.innerHTML = "";
  for (let i = 1; i <= 11; i++) {
    wrapper.innerHTML += `
      <div class="swiper-slide">
        <img src="./img/book/The-Book2025-${i}.png" loading="lazy" decoding="async" alt="صفحة ${i}" class="img-fluid">
      </div>`;
  }
}

/* ==================== Initializing All Swipers ==================== */
function initAllSwipers() {
  if (document.querySelector(".membersSwiper")) {
    new Swiper(".membersSwiper", {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: false,
      autoplay: { delay: 4000, disableOnInteraction: false },
      navigation: { nextEl: ".members-next", prevEl: ".members-prev" },
      grid: { rows: 2, fill: "row" },
      breakpoints: {
        0: { slidesPerView: 1, grid: { rows: 2 } },
        576: { slidesPerView: 2, grid: { rows: 2 } },
        992: { slidesPerView: 3, grid: { rows: 2 } },
      },
    });
  }

  if (document.querySelector(".bookSwiper")) {
    new Swiper(".bookSwiper", {
      direction: "vertical",
      slidesPerView: 1,
      loop: true,
      mousewheel: true,
      grabCursor: true,
      autoplay: { delay: 3000 },
      pagination: { el: ".swiper-pagination", clickable: true },
    });
  }

  if (document.querySelector(".screensSwiper")) {
    new Swiper(".screensSwiper", {
      slidesPerView: 1,
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      centeredSlides: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
  }
}

/* ==================== Scroll Effects (محسّن) ==================== */
const scrollBtn = document.getElementById("scrollBtn");
const header = document.querySelector(".header");
let ticking = false;

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      if (header) header.classList.toggle("slidedown", window.scrollY > 150);
      if (scrollBtn)
        scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";

      // Active Link Highlight
      const fromTop = window.scrollY + 200;
      const sections = document.querySelectorAll("section");

      sections.forEach((sec) => {
        if (
          sec.offsetTop <= fromTop &&
          sec.offsetTop + sec.offsetHeight > fromTop
        ) {
          const navLinks = document.querySelectorAll(".nav-links a");
          navLinks.forEach((a) => {
            a.classList.toggle(
              "active",
              a.getAttribute("href") === `#${sec.id}`,
            );
          });
        }
      });

      ticking = false;
    });
    ticking = true;
  }
});

if (scrollBtn) {
  scrollBtn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
}

/* ==================== Particles Background (خفيف) ==================== */
if (document.getElementById("particles-js")) {
  particlesJS("particles-js", {
    particles: {
      number: { value: 40, density: { enable: true, value_area: 1000 } },
      color: { value: "#d97706" },
      shape: { type: "circle" },
      opacity: { value: 0.3, random: false },
      size: { value: 2, random: false },
      move: {
        enable: true,
        speed: 1,
        random: false,
        direction: "none",
        out_mode: "out",
      },
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: false },
        onclick: { enable: false },
      },
    },
    retina_detect: false,
  });
}

/* ==================== Initialization The Year ==================== */
const copyrightYear = document.querySelector(".footer-section > p");
if (copyrightYear) {
  const currentYear = new Date().getFullYear();
  copyrightYear.textContent = `.© ${currentYear} جميع الحقوق محفوظة`;
}

/* ==================== DOM Loaded Initialization ==================== */
document.addEventListener("DOMContentLoaded", () => {
  renderMembers();
  initBookPages();
  initAllSwipers();
  initScreenShots();
});
