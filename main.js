// setup date
const date = (document.getElementById("date").innerHTML =
  new Date().getFullYear());
// setup nav
const navBtn = document.getElementById("nav-btn");
const navbar = document.getElementById("navbar");
const navClose = document.getElementById("nav-close");
// show nav
navBtn.addEventListener("click", () => {
  navbar.classList.add("showNav");
});
// close nav
navClose.addEventListener("click", () => {
  navbar.classList.remove("showNav");
});

const allSection = document.querySelectorAll(".section");

const secFun = function (entries, observeer) {
  const [entry] = entries;
  console.log(entry);

  if (!entry.isIntersecting) return;
  entry.target.classList.remove("section-hidden");

  observeer.unobserve(entry.target);
};

const sectionObserver = new IntersectionObserver(secFun, {
  root: null,
  threshold: 0.15,
});

allSection.forEach(function (section) {
  sectionObserver.observe(section);
  section.classList.add("section-hidden");
});

const product = document.querySelector(".products");

const btnBanner = document.querySelector(".banner-btn");

btnBanner.addEventListener("click", function (e) {
  e.preventDefault();
  product.scrollIntoView({ behavior: "smooth" });
});
