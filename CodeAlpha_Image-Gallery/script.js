const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filters button");
const searchInput = document.getElementById("searchInput");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const imageCounter = document.getElementById("imageCounter");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let activeFilter = "all";
let currentIndex = 0;
let visibleItems = Array.from(galleryItems);

function updateGallery() {
  const searchValue = searchInput.value.toLowerCase();
  visibleItems = [];

  galleryItems.forEach(item => {
    const category = item.dataset.category;
    const title = item.dataset.title.toLowerCase();

    const matchesFilter = activeFilter === "all" || category === activeFilter;
    const matchesSearch = title.includes(searchValue);

    if (matchesFilter && matchesSearch) {
      item.classList.remove("hide");
      visibleItems.push(item);
    } else {
      item.classList.add("hide");
    }
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    activeFilter = button.dataset.filter;
    updateGallery();
  });
});

searchInput.addEventListener("input", updateGallery);

galleryItems.forEach(item => {
  item.addEventListener("click", () => {
    visibleItems = Array.from(galleryItems).filter(i => !i.classList.contains("hide"));
    currentIndex = visibleItems.indexOf(item);
    openLightbox();
  });
});

function openLightbox() {
  const selectedItem = visibleItems[currentIndex];
  const image = selectedItem.querySelector("img");

  lightboxImg.src = image.src;
  lightboxTitle.textContent = selectedItem.dataset.title;
  lightboxCategory.textContent = selectedItem.dataset.category;
  imageCounter.textContent = `${currentIndex + 1} / ${visibleItems.length}`;

  lightbox.style.display = "flex";
}

function closeLightbox() {
  lightbox.style.display = "none";
}

function nextImage() {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  openLightbox();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  openLightbox();
}

closeBtn.addEventListener("click", closeLightbox);
nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);

lightbox.addEventListener("click", e => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", e => {
  if (lightbox.style.display === "flex") {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
  }
});