/* =========================
  1) Hero Slider (sec-1)
========================= */
(() => {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");
  const prevBtn = document.querySelector(".hero-prev");
  const nextBtn = document.querySelector(".hero-next");
  const slider = document.querySelector(".hero-slider");

  if (!slides.length) return;

  let current = 0;
  let timer = null;
  const INTERVAL = 4000;

  function render(index) {
    slides.forEach((s) => s.classList.remove("is-active"));
    dots.forEach((d) => d.classList.remove("is-active"));

    slides[index].classList.add("is-active");
    if (dots[index]) dots[index].classList.add("is-active");
  }

  function go(nextIndex) {
    current = (nextIndex + slides.length) % slides.length;
    render(current);
  }

  function next() { go(current + 1); }
  function prev() { go(current - 1); }

  function startAuto() {
    stopAuto();
    timer = setInterval(next, INTERVAL);
  }

  function stopAuto() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  nextBtn?.addEventListener("click", () => {
    next();
    startAuto();
  });

  prevBtn?.addEventListener("click", () => {
    prev();
    startAuto();
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      go(idx);
      startAuto();
    });
  });

  // hover 시 pause (원하면 삭제 가능)
  slider?.addEventListener("mouseenter", stopAuto);
  slider?.addEventListener("mouseleave", startAuto);

  render(current);
  startAuto();
})();

/* =========================
  2) Scroll Top Button (fixed-arrow)
========================= */
(() => {
  const btn = document.querySelector(".fixed-arrow");
  if (!btn) return;

  function onScroll() {
    if (window.scrollY > 500) btn.classList.add("is-show");
    else btn.classList.remove("is-show");
  }

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", onScroll);
  onScroll();
})();

/* =========================
  3) Sec-5 Tabs (menu -> content)
========================= */
(() => {
  const menuLinks = document.querySelectorAll(".sec-5-menu a");
  const contents = document.querySelectorAll(".sec-5-content-wrap .content");
  if (!menuLinks.length || !contents.length) return;

  function setActive(index) {
    menuLinks.forEach((a) => a.classList.remove("is-active"));
    contents.forEach((c) => c.classList.remove("is-show"));

    if (menuLinks[index]) menuLinks[index].classList.add("is-active");
    if (contents[index]) contents[index].classList.add("is-show");
  }

  menuLinks.forEach((a, idx) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      setActive(idx);
    });
  });

  // 초기 탭
  setActive(0);
})();

/* =========================
  4) Mobile Nav (optional: 토글 형태)
  - 현재 HTML에 메뉴 패널이 없어서 "버튼 눌림 상태"만 토글
  - 네가 모바일 메뉴 패널 만들면 여기서 열고 닫게 확장 가능
========================= */
(() => {
  const btn = document.querySelector(".mob-nav-btn");
  if (!btn) return;

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    btn.classList.toggle("is-open");
  });
})();
