const galleryModal = document.querySelector("#galleryModal");
const galleryButtons = document.querySelectorAll(".service-card__button");
const closeGalleryButton = document.querySelector("#closeGallery");
const galleryImage = document.querySelector("#galleryImage");
const galleryThumbnails = document.querySelector("#galleryThumbnails");

const previousImageButton = document.querySelector("#previousImage");
const nextImageButton = document.querySelector("#nextImage");

const galleries = {
  sobrancelhas: [
    "imagens/sobrancelhas/sobrancelha1.jpeg",
    "imagens/sobrancelhas/sobrancelha2.jpeg",
    "imagens/sobrancelhas/sobrancelha3.jpeg",
    "imagens/sobrancelhas/sobrancelha4.jpeg",    
  ],

  cilios: [
    "imagens/cilios/cilios1.jpeg",
    "imagens/cilios/cilios2.jpeg",
    "imagens/cilios/cilios3.jpeg",
    "imagens/cilios/cilios4.jpeg",
    "imagens/cilios/cilios5.jpeg",
    "imagens/cilios/cilios6.jpeg",
    "imagens/cilios/cilios7.jpeg",    
    
  ],

  unhas: [
    "imagens/unhas/unha1.jpeg",
    "imagens/unhas/unha 2.jpeg",
    "imagens/unhas/unha3.jpeg",
    "imagens/unhas/unha4.jpeg",
    "imagens/unhas/unha5.jpeg",
    "imagens/unhas/unha6.jpeg",
    "imagens/unhas/unha7.jpeg",
    "imagens/unhas/unha8.jpeg",
    "imagens/unhas/unha9.jpeg",
    "imagens/unhas/unha10.jpeg",
    "imagens/unhas/unha11.jpeg",
    "imagens/unhas/unha12.jpeg",
    "imagens/unhas/unha13.jpeg",
    "imagens/unhas/unha14.jpeg",
    "imagens/unhas/unha15.jpeg",
    "imagens/unhas/unha16.jpeg",
    "imagens/unhas/unha17.jpeg",
    "imagens/unhas/unha18.jpeg",
    "imagens/unhas/unha19.jpeg",
    "imagens/unhas/unha20.jpeg",
    "imagens/unhas/unha21.jpeg",
    "imagens/unhas/unha22.jpeg",
    "imagens/unhas/unha23.jpeg",
    "imagens/unhas/unha24.jpeg",
    "imagens/unhas/unha25.jpeg",
    "imagens/unhas/unha26.jpeg",
    "imagens/unhas/unha27.jpeg",
    "imagens/unhas/unha28.jpeg",
    "imagens/unhas/unha29.jpeg",
    "imagens/unhas/unha30.jpeg",
    "imagens/unhas/pe1.jpeg",
    "imagens/unhas/pe2.jpeg",

    
  ],
};
let currentGallery = [];
let currentImageIndex = 0;

galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const galleryName = button.dataset.galeria;
    const selectedGallery = galleries[galleryName];

    currentGallery = selectedGallery;
    currentImageIndex = 0;

    galleryImage.src = selectedGallery[0];
    galleryImage.alt = `Trabalho de ${galleryName}`;

    galleryThumbnails.innerHTML = "";

    selectedGallery.forEach((imagePath, index) => {
      const thumbnailButton = document.createElement("button");
      const thumbnailImage = document.createElement("img");

      thumbnailButton.type = "button";
      thumbnailButton.classList.add("gallery-modal__thumbnail");

      thumbnailImage.src = imagePath;
      thumbnailImage.alt = `Miniatura ${index + 1} de ${galleryName}`;

      thumbnailButton.appendChild(thumbnailImage);

      thumbnailButton.addEventListener("click", () => {
        galleryImage.src = imagePath;
        galleryImage.alt = `Trabalho ${index + 1} de ${galleryName}`;
      });

      galleryThumbnails.appendChild(thumbnailButton);
    });

    galleryModal.classList.add("is-open");
    galleryModal.setAttribute("aria-hidden", "false");
  });
});

closeGalleryButton.addEventListener("click", () => {
  galleryModal.classList.remove("is-open");
  galleryModal.setAttribute("aria-hidden", "true");
});

nextImageButton.addEventListener("click", () => {
  currentImageIndex++;

  if (currentImageIndex >= currentGallery.length) {
    currentImageIndex = 0;
  }

  galleryImage.src = currentGallery[currentImageIndex];
});

previousImageButton.addEventListener("click", () => {
  currentImageIndex--;

  if (currentImageIndex < 0) {
    currentImageIndex = currentGallery.length - 1;
  }

  galleryImage.src = currentGallery[currentImageIndex];
});

const revealElements = document.querySelectorAll(
  ".reveal-left, .reveal-right, .reveal-up, .reveal-fade",
);

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");

        // Faz a animação acontecer apenas uma vez
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  },
);

revealElements.forEach((element) => {
  observer.observe(element);
});

const backToTopButton = document.querySelector("#backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTopButton.classList.add("is-visible");
  } else {
    backToTopButton.classList.remove("is-visible");
  }
});

backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});


/* ==========================
   PARALLAX DA FOTO
========================== */

const aboutSection = document.querySelector(".about");
const parallaxImage = document.querySelector(".parallax-image");

function parallaxEffect() {
  if (!aboutSection || !parallaxImage) return;

  const rect = aboutSection.getBoundingClientRect();

  // Executa apenas quando a seção está visível
  if (rect.bottom > 0 && rect.top < window.innerHeight) {

    // Calcula o centro da seção
    const offset = rect.top - window.innerHeight / 2;

    // Quanto menor o número, mais suave o efeito
    const translate = offset * -0.12;

    parallaxImage.style.transform = `translateY(${translate}px)`;

  }
}

window.addEventListener("scroll", parallaxEffect);
window.addEventListener("load", parallaxEffect);