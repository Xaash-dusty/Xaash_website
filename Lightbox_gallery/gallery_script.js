const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeBtn = document.getElementById("close-btn");
const galleryImage = document.querySelectorAll(".gallery-item");

galleryImage.forEach((image) =>
  image.addEventListener("click", (e) => {
    console.log(e.target.src.split("-thumbnail").join(""));
    lightbox.style.display = "flex";
    lightboxImage.setAttribute(
      "src",
      e.target.src.split("-thumbnail").join(""),
    );
  }),
);
lightbox.addEventListener("click", (e) => {
  if(e.target !== lightboxImage) lightbox.style.display = "none";
});
