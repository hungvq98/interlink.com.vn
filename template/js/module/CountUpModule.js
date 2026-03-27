import { CountUp } from "../../assets/library/countUp/countUp.min.js";
export default function CountUpModule() {
  const numElements = document.querySelectorAll(".countNum");
  let hasAnimated = new Set();
  const currentYear = new Date().getFullYear();

  function initYearText() {
    numElements.forEach((v) => {
      if (v.classList.contains("yearOld")) {
        const originalVal = v.textContent.replace(/\./g, "");
        v.dataset.target = originalVal;

        v.textContent = currentYear;
      }
    });
  }

  initYearText();

  function startCountUp(v) {
    let n = 0;

    let options = {
      separator: ",",
      decimal: ".",
      duration: 3,
    };

    if (v.classList.contains("yearOld")) {
      n = parseInt(v.dataset.target) || 0;

      options.startVal = currentYear;
      options.separator = "";
    } else {
      n = parseInt(v.textContent.replace(/\./g, "")) || 0;
    }

    let countUp = new CountUp(v, n, options);

    if (!hasAnimated.has(v)) {
      countUp.start();
      hasAnimated.add(v);
    }
  }

  function checkVisibility() {
    numElements.forEach((v) => {
      const rect = v.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8 && !hasAnimated.has(v)) {
        startCountUp(v);
        v.classList.add("is-inview");
      }
    });
  }

  window.addEventListener("scroll", checkVisibility);
  checkVisibility();
}
