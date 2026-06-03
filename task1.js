const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

// Open Lightbox
galleryImages.forEach((img, index) => {

  img.addEventListener("click", () => {
    currentIndex = index;
    showImage();
    lightbox.style.display = "flex";
  });

});

// Show Current Image
function showImage() {
  lightboxImg.src = galleryImages[currentIndex].src;
}

// Next Image
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  showImage();
});

// Previous Image
prevBtn.addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + galleryImages.length) % galleryImages.length;

  showImage();
});

// Close Lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Close when clicking outside image
lightbox.addEventListener("click", (e) => {

  if (
    e.target !== lightboxImg &&
    e.target !== nextBtn &&
    e.target !== prevBtn
  ) {
    lightbox.style.display = "none";
  }

});

// Filter Images
function filterImages(category) {

  const items = document.querySelectorAll(".gallery-item");

  items.forEach(item => {

    if (category === "all") {
      item.style.display = "block";
    }

    else {

      if (item.classList.contains(category)) {
        item.style.display = "block";
      }

      else {
        item.style.display = "none";
      }
    }

  });

}