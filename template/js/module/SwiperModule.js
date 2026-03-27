export default function SwiperModule() {
  function functionSlider(element, customizeOption, typePagi) {
    const swiperSlider = document.querySelectorAll(element);
    if (swiperSlider) {
      swiperSlider.forEach((item) => {
        const swiper = item.querySelector(".swiper");
        const pagi = item.querySelector(".swiper-pagination");
        const next = item.querySelector(".swiper-next");
        const prev = item.querySelector(".swiper-prev");
        if (!typePagi) {
          typePagi = "fraction";
        }
        var slide = new Swiper(swiper, {
          watchSlidesProgress: true,
          pagination: {
            el: pagi,
            type: typePagi,
            formatFractionCurrent: function (number) {
              return number < 10 ? "0" + number : number;
            },
            formatFractionTotal: function (number) {
              return number < 10 ? "0" + number : number;
            },
          },
          navigation: {
            nextEl: next,
            prevEl: prev,
          },
          fadeEffect: {
            crossFade: true,
          },
          ...customizeOption,
        });
      });
    }
  }

  functionSlider(".element", {
    speed: 1200,
    autoplay: {
      delay: 2600,
    },
    initialSlide: 0,
    centeredSlides: false,
    loop: false,
    effect: "slide",
  });
  functionSlider(".slideSw", {
    speed: 1200,
    autoplay: {
      delay: 2600,
    },
    slidesPerView: "auto",
    initialSlide: 0,
    centeredSlides: false,
    loop: false,
    effect: "slide",
  });
  const slideSasSw = document.querySelector(".slideSasSw");
  if (slideSasSw) {
    const sasSlide = slideSasSw.querySelectorAll(".swiper-slide");
    const sasContent = slideSasSw.querySelectorAll(".itemSasContent");

    if (sasContent.length) {
      sasContent.forEach((el) => el.classList.remove("open"));
      sasContent[0].classList.add("open");
    }

    sasSlide.forEach((item, idx) => {
      item.addEventListener("mouseenter", () => {
        sasContent.forEach((el) => el.classList.remove("open"));
        if (sasContent[idx]) sasContent[idx].classList.add("open");
      });
    });
  }

  functionSlider(".slideSasSw", {
    speed: 1200,
    autoplay: {
      delay: 2600,
      pauseOnMouseEnter: true,
    },
    slidesPerView: "auto",
    initialSlide: 0,
    centeredSlides: true,
    loop: true,
    effect: "slide",
  });
  functionSlider(".slideSwNonPlay", {
    speed: 1200,
    autoplay: {
      delay: 2600,
      disableOnInteraction: true,
      pauseOnMouseEnter: true,
    },
    slidesPerView: "auto",
    initialSlide: 5,
    centeredSlides: false,
    loop: true,
    effect: "slide",
    allowTouchMove: false,
  });
  functionSlider(".slideFb", {
    speed: 1200,
    autoplay: {
      delay: 2600,
    },
    slidesPerView: "auto",
    initialSlide: 0,
    centeredSlides: false,
    loop: false,
    effect: "slide",
    pagination: {
      type: "fraction",
      formatFractionCurrent: function (number) {
        return number < 10 ? "0" + number : number;
      },
      formatFractionTotal: function (number) {
        return number < 10 ? "0" + number : number;
      },
      el: ".sec-rmk-fb .swiper-pagination",
    }
  });
  functionSlider(".slideSwLogo", {
    speed: 6000,
    allowTouchMove: false,
    freeMode: true,
    freeModeMomentum: false,
    autoplay: {
      delay: 0,
    },
    slidesPerView: "auto",
    initialSlide: 0,
    centeredSlides: true,
    effect: "slide",
    loop: true,
  });
  functionSlider(".slideFade", {
    speed: 1200,
    autoplay: {
      delay: 2600,
    },
    slidesPerView: "auto",
    initialSlide: 0,
    centeredSlides: false,
    loop: false,
    effect: "fade",
  });
  const slideAbvSwEl = document.querySelector(".slideAbvSw");
  const abvCore = document.querySelector(".abv-core");
  if (slideAbvSwEl) {
    const swiper = slideAbvSwEl.querySelector(".swiper");
    const pagi = slideAbvSwEl.querySelector(".swiper-pagination");
    const next = slideAbvSwEl.querySelector(".swiper-next");
    const prev = slideAbvSwEl.querySelector(".swiper-prev");
    const abvSlides = abvCore ? abvCore.querySelectorAll(".b-box") : [];

    const slideAbvSw = new Swiper(swiper, {
      speed: 1200,
      autoplay: { delay: 2600 },
      slidesPerView: "auto",
      initialSlide: 0,
      centeredSlides: false,
      loop: false,
      effect: "fade",
      fadeEffect: { crossFade: true },
    });

    if (abvSlides.length) {
      abvSlides.forEach((item, idx) => {
        item.addEventListener("mouseenter", () => {
          slideAbvSw.slideTo(idx);
        });
      });
    }
  }

  functionSlider(".slideHome", {
    speed: 1200,
    autoplay: {
      delay: 2600,
    },
    slidesPerView: "auto",
    initialSlide: 0,
    centeredSlides: false,
    loop: false,
    effect: "fade",
    pagination: {
      el: ".bnh-pagi",
      type: "fraction",
      formatFractionCurrent: function (number) {
        return number < 10 ? "0" + number : number;
      },
      formatFractionTotal: function (number) {
        return number < 10 ? "0" + number : number;
      },
    },
  });
  functionSlider(".slideLoop", {
    speed: 1200,
    autoplay: {
      delay: 2600,
    },
    slidesPerView: "auto",
    initialSlide: 0,
    centeredSlides: false,
    loop: true,
    effect: "slide",
  });
  const prodt_silder = document.querySelectorAll(".prdsSlider");
  if (prodt_silder) {
    prodt_silder.forEach((item, i) => {
      const swiperMain = item.querySelector(".prdsMainSw .swiper");
      const swiperThumb = item.querySelector(".prdsThumbSw .swiper");

      const itemImg = new Swiper(swiperThumb, {
        speed: 1200,
        slidesPerView: "auto",
        grabCursor: true,
        loop: true,
        initialSlide: 0,
        slideToClickedSlide: true,
      });
      //
      const itemMain = new Swiper(swiperMain, {
        speed: 1200,
        autoplay: {
          delay: 2600,
        },
        slidesPerView: "auto",
        effect: "fade",
        loop: true,
        navigation: {
          nextEl: ".bn-exp-control .swiper-next",
          prevEl: ".bn-exp-control .swiper-prev",
        },
        initialSlide: 0,
        fadeEffect: {
          crossFade: true,
        },
        grabCursor: true,
        thumbs: {
          swiper: itemImg,
        },
      });
    });
    //
  }

  const swiperHasProgress = document.querySelectorAll(".slideProgress")
  if (swiperHasProgress) {
    swiperHasProgress.forEach(swipers => {
      const swiperPro = swipers.querySelector(".swiper")
      const progressFill = swipers.querySelector('.progress-fill')
      const swiperPrev = swipers.querySelector(".swiper-prev")
      const swiperNext = swipers.querySelector(".swiper-next")
      const swiperPagi = swipers.querySelector(".swiper-pagination")
      const swiperNews = new Swiper(swiperPro, {
        speed: 1200,
        slidesPerView: "auto",
        // slidesPerGroup: 2,
        initialSlide: 0,
        centeredSlides: false,
        loop: false,
        spaceBetween: 0,
        effect: "slide",
        navigation: {
          prevEl: swiperPrev,
          nextEl: swiperNext,
        },
        pagination: {
          type: "fraction",
          formatFractionCurrent: function (number) {
            return number < 10 ? "0" + number : number;
          },
          formatFractionTotal: function (number) {
            return number < 10 ? "0" + number : number;
          },
          el: swiperPagi,
        }
      });
      function setProgressVar(sw) {
        const min = sw.minTranslate();
        const max = sw.maxTranslate();
        const t = sw.translate;
        const ratio = (max - min) ? ((t - min) / (max - min)) : 0;
        const clamped = Math.max(0, Math.min(1, ratio));
        const percent = (clamped * 100).toFixed(3) + '%';
        progressFill?.style.setProperty('--progress', percent);
      }

      swiperNews.on('init', () => setProgressVar(swiperNews));
      swiperNews.on('setTranslate', () => setProgressVar(swiperNews));
      swiperNews.on('transitionEnd', () => setProgressVar(swiperNews));
      swiperNews.on('resize', () => setProgressVar(swiperNews));
      swiperNews.on('slidesLengthChange', () => setProgressVar(swiperNews));

      // nếu swiperNews auto init
      setProgressVar(swiperNews);
    })
  }

  functionSlider(".dvc-slider", {
    speed: 1200,
    autoplay: {
      delay: 2600,
    },
    slidesPerView: "auto",
    initialSlide: 0,
    centeredSlides: false,
    loop: true,
    effect: "slide",
  });

  if (window.innerWidth > 1200) {
    const homeBns = document.querySelectorAll(".splitCardJS");
    console.log("ok");

    if (homeBns.length) {
      homeBns.forEach(homeBanner => {
        const homeBnItems = homeBanner.querySelectorAll(".splitCardItemJS ");
        const tabsItem = homeBanner.querySelectorAll(".dvc-tab")
        const homeBnItemsActive = homeBanner.querySelector(".splitCardItemJS.active")
        let currentIndex = 0;
        let interval;
        homeBnItemsActive.style = `min-height:${homeBnItemsActive.clientHeight}px`;
        function handleBn(index) {
          homeBnItems.forEach(item => item.classList.remove("active"));
          tabsItem.forEach(tab => tab.classList.remove("open"));
          homeBnItems[index].classList.add("active");
          tabsItem[index].classList.add("open");
        }

        // function startAutoChange() {
        //   interval = setInterval(() => {
        //     handleBn(currentIndex);
        //     currentIndex = (currentIndex + 1) % homeBnItems.length;
        //   }, 3000);
        // }

        homeBnItems.forEach((homeBnItem, index) => {
          homeBnItem.addEventListener("mouseenter", () => {
            clearInterval(interval);
            handleBn(index);
          });

          homeBnItem.addEventListener("mouseleave", () => {
            // startAutoChange();
          });
        });

        // Bắt đầu chạy lần đầu
        // startAutoChange();
      });
    }
  }



  const items = document.querySelectorAll('.rmk-exp__item');
  if (items) {
    items.forEach(item => {
      item.addEventListener('mouseover', function () {
        items.forEach(el => {
          el.classList.remove('active');
        });

        this.classList.add('active');
      });
    });
  }


  // 1. Lấy wrapper của slider bên phải (main) và dời 2 slide đầu xuống cuối
  const mainWrapper = document.querySelector('.rmk-service__main .swiper-wrapper');
  if (mainWrapper) {
    const slides = mainWrapper.querySelectorAll('.swiper-slide');
    if (slides.length >= 3) {
      mainWrapper.appendChild(slides[0]);
      mainWrapper.appendChild(slides[1]);
    }
  }

  const services = document.querySelector(".rmk-service");
  if (services) {
    const progressFill = services.querySelector('.progress-fill');
    const swiperPrev = services.querySelector(".swiper-prev");
    const swiperNext = services.querySelector(".swiper-next");
    const swiperPagi = services.querySelector(".swiper-pagination");

    // 2. Hàm tính toán Progress Bar chuẩn cho chế độ Loop
    function setProgressVar(sw) {
      if (!progressFill) return;

      // Lấy tổng số slide thật (lọc bỏ các slide nhân bản class 'swiper-slide-duplicate')
      const realSlidesCount = sw.slides.filter(slide => !slide.classList.contains('swiper-slide-duplicate')).length;
      if (realSlidesCount === 0) return;

      // sw.realIndex chạy từ 0 đến (realSlidesCount - 1)
      const currentSlide = sw.realIndex + 1;
      const percent = ((currentSlide / realSlidesCount) * 100).toFixed(3) + '%';

      progressFill.style.setProperty('--progress', percent);
    }

    // 3. Khởi tạo Swiper Thumb
    var rmkService = new Swiper(".rmk-service__thumb .swiper", {
      speed: 1200,
      slidesPerView: "auto",
      initialSlide: 0,
      centeredSlides: false,
      loop: true,
      loopedSlides: 6, // Lưu ý: Số này phải bằng tổng số lượng thẻ ảnh gốc của bạn
      effect: "slide",
      navigation: {
        prevEl: swiperPrev,
        nextEl: swiperNext,
      },
      pagination: {
        type: "fraction",
        el: swiperPagi,
        formatFractionCurrent: number => number < 10 ? "0" + number : number,
        formatFractionTotal: number => number < 10 ? "0" + number : number,
      },
      // Khai báo sự kiện ngay lúc khởi tạo
      on: {
        init: function () {
          setProgressVar(this);
        },
        slideChange: function () {
          setProgressVar(this);
        }
      }
    });

    // 4. Khởi tạo Swiper Main
    var rmkService2 = new Swiper(".rmk-service__main .swiper", {
      speed: 1200,
      slidesPerView: "auto",
      initialSlide: 0,
      centeredSlides: false,
      loop: true,
      loopedSlides: 6, // Phải bằng số loopedSlides của Swiper Thumb
      effect: "slide",
    });

    // 5. Liên kết controller
    rmkService.controller.control = rmkService2;
    rmkService2.controller.control = rmkService;
  }




  const twosplides = document.querySelectorAll(".rmk-brand .splide")
  if (twosplides) {
    twosplides.forEach((splidex, index) => {
      new Splide(splidex, {
        type: 'loop',
        drag: 'free',
        focus: 'center',
        perMove: 1,
        perPage: 5.5,
        direction: index == 1 ? "rtl" : "ltr",
        gap: 24,
        autoScroll: {
          speed: 0.5,
        },
        breakpoints: {
          420: {
            perPage: 2,
            gap: 12,
          },
          501: {
            perPage: 3,
            gap: 12,
          },
          769: {
            perPage: 4,
            gap: 24,
          },
          1201: {
            perPage: 5.5,
            gap: 24,
          }
        },
      }).mount(window.splide.Extensions);
    })
  }


  // Tab
  let notab = document.querySelectorAll(".notabJS");
  if (notab) {
    notab.forEach((t) => {
      let tBtn = t.querySelectorAll(".notabBtn");
      let tPanel = t.querySelectorAll(".notabPanel");
      // remove swiper active

      // for tab
      if (tBtn.length !== 0 && tPanel.length === tBtn.length) {
        tBtn[0].classList.add("active");
        tPanel[0].classList.add('open');

        for (let i = 0; i < tBtn.length; i++) {
          tBtn[i].addEventListener("click", showPanel);

          function showPanel(e) {
            e.preventDefault();
            for (let a = 0; a < tBtn.length; a++) {
              tBtn[a].classList.remove("active");
              tPanel[a].classList.remove('open');
            }
            tBtn[i].classList.add("active");
            tPanel[i].classList.add('open');

          }
        }
      }
    });
  }



  const rmkBoxs = document.querySelectorAll(".rmk-progress__box")
  if (rmkBoxs) {
    rmkBoxs.forEach(items => {
      const imgH = items.querySelector(".right .img").clientHeight;
      const leftBox = items.querySelector(".left .wrapper")
      const body = document.querySelector("body")
      leftBox.style.maxHeight = `${imgH}px`;

      document.addEventListener("mouseover", (e) => {
        if (leftBox.contains(e.target)) {
          $(leftBox).click();

        } else {
          $(body).click();

        }
      })
    })
  }


  // Lấy tất cả các thẻ a có class 'rmk-progress__link'
  const progressLinks = document.querySelectorAll('.rmk-progress__link');
  // Thay '.your-header-class' bằng class hoặc id thực tế của header trên website bạn
  const header = document.querySelector('header') || document.querySelector('.header');
  if (progressLinks && header) {

    progressLinks.forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();

        // 1. Cập nhật class active
        progressLinks.forEach(item => item.classList.remove('active'));
        this.classList.add('active');

        // 2. Lấy ID mục tiêu
        const targetId = this.getAttribute('href').replace('#', '');
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
          // Lấy chiều cao của header (nếu không có header thì mặc định là 0)
          const headerHeight = header ? header.offsetHeight : 0;

          // Tính toán vị trí: (Vị trí section so với tài liệu) - (Chiều cao header)
          const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;

          // Thực hiện cuộn mượt mà đến vị trí đã tính
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }


  // =============
  const lgWrapper = document.querySelector('.mobile-lg');
  const lgTrigger = document.querySelector('.mobile-lg__it');
  // lgDrop không bắt buộc phải gọi ra biến nếu bạn chỉ dùng CSS để ẩn/hiện dựa vào class 'is-open' của lgWrapper
  // const lgDrop = document.querySelector('.mobile-lg__drop'); 

  // Chỉ thực thi đoạn code bên trong nếu tìm thấy cả wrapper và trigger trên trang
  if (lgWrapper && lgTrigger) {

    // Hàm kiểm tra xem có phải màn hình mobile/tablet không (thường <= 1024px)
    const isMobile = () => window.innerWidth <= 1024;

    // --- XỬ LÝ CLICK (Cho Mobile) ---
    lgTrigger.addEventListener('click', function (e) {
      if (isMobile()) {
        e.stopPropagation(); // Ngăn sự kiện nổi bọt lên document
        lgWrapper.classList.toggle('is-open');
      }
    });

    // Đóng dropdown khi click ra ngoài vùng menu
    document.addEventListener('click', function (e) {
      // Nếu click không nằm trong lgWrapper thì xóa class is-open
      if (!lgWrapper.contains(e.target)) {
        lgWrapper.classList.remove('is-open');
      }
    });

    // --- XỬ LÝ HOVER (Cho Desktop) ---
    lgWrapper.addEventListener('mouseenter', function () {
      if (!isMobile()) {
        this.classList.add('is-open');
      }
    });

    lgWrapper.addEventListener('mouseleave', function () {
      if (!isMobile()) {
        this.classList.remove('is-open');
      }
    });

  }



  functionSlider(".rmk-project__slider", {
    speed: 1200,
    autoplay: {
      delay: 2600,
    },
    slidesPerView: "auto",
    initialSlide: 0,
    centeredSlides: false,
    loop: false,
    effect: "slide",
    pagination: {
      type: "fraction",
      formatFractionCurrent: function (number) {
        return number < 10 ? "0" + number : number;
      },
      formatFractionTotal: function (number) {
        return number < 10 ? "0" + number : number;
      },
      el: ".rmk-project__slider .swiper-pagination",
    }
  });


  // Copy
  const copyBtn = document.querySelectorAll(".copyJS")
  if (copyBtn) {
    copyBtn.forEach(item => {
      const copyTxt = item.querySelector(".txt")
      item.addEventListener("click", (e) => {
        e.preventDefault();
        copyUrl();
      })
      function copyUrl() {
        const url = window.location.href; // Lấy URL hiện tại
        navigator.clipboard.writeText(url)
          .then(() => {
            item.classList.add("active");
            setTimeout(() => {
              item.classList.remove("active");
            }, 500)
          })
      }
    })

  }

  functionSlider(".rmk-news-rlt__slider", {
    speed: 1200,
    autoplay: {
      delay: 2600,
    },
    slidesPerView: "auto",
    initialSlide: 0,
    centeredSlides: false,
    loop: false,
    effect: "slide",
  });

}
