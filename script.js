const prev = document.querySelector("#prev");
const next = document.querySelector("#next");

let carouselVp = document.querySelector("#carousel-vp");
let cCarouselInner = document.querySelector("#cCarousel-inner");

let carouselInnerWidth = cCarouselInner.getBoundingClientRect().width;
let leftValue = 0;

// Function to calculate movement size (card width + gap)
function getTotalMovementSize() {
  return (
    parseFloat(
      document.querySelector(".cCarousel-item").getBoundingClientRect().width,
      10
    ) +
    parseFloat(
      window.getComputedStyle(cCarouselInner).getPropertyValue("gap"),
      10
    )
  );
}

let totalMovementSize = getTotalMovementSize();

// --- Prev Button ---
prev.addEventListener("click", () => {
  if (leftValue !== 0) {
    leftValue += totalMovementSize; // move carousel right
    cCarouselInner.style.left = leftValue + "px";
  }
});

// --- Next Button ---
next.addEventListener("click", () => {
  const carouselVpWidth = carouselVp.getBoundingClientRect().width;
  if (carouselInnerWidth - Math.abs(leftValue) > carouselVpWidth) {
    leftValue -= totalMovementSize; // move carousel left
    cCarouselInner.style.left = leftValue + "px";
  }
});

// --- Media Queries for responsiveness ---
const mediaQuery510 = window.matchMedia("(max-width: 510px)");
const mediaQuery770 = window.matchMedia("(max-width: 770px)");

mediaQuery510.addEventListener("change", mediaManagement);
mediaQuery770.addEventListener("change", mediaManagement);

let oldViewportWidth = window.innerWidth;

function mediaManagement() {
  const newViewportWidth = window.innerWidth;

  // update sizes when viewport changes
  carouselInnerWidth = cCarouselInner.getBoundingClientRect().width;
  totalMovementSize = getTotalMovementSize();

  if (leftValue <= -totalMovementSize && oldViewportWidth < newViewportWidth) {
    leftValue += totalMovementSize;
    cCarouselInner.style.left = leftValue + "px";
    oldViewportWidth = newViewportWidth;
  } else if (
    leftValue <= -totalMovementSize &&
    oldViewportWidth > newViewportWidth
  ) {
    leftValue -= totalMovementSize;
    cCarouselInner.style.left = leftValue + "px";
    oldViewportWidth = newViewportWidth;
  }
}

// --- Update carousel width & movement size on window resize ---
window.addEventListener("resize", () => {
  carouselInnerWidth = cCarouselInner.getBoundingClientRect().width;
  totalMovementSize = getTotalMovementSize();
});
