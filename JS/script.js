/*const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'vertical',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});

var swiper = new Swiper(".mySwiper", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });*/

/*var swiper = new Swiper(".mySwiper", {
      pagination: {
        el: ".swiper-pagination",
      },
    });*/
    /*AOS SCRIPT*/
    AOS.init();

    const partner_swiper = new Swiper(".partner-swiper", {
  slidesPerView: "auto",
  spaceBetween: 40,
  loop: true,
  speed: 8000,
  freeMode: true,
  freeModeMomentum: false,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
    // pauseOnMouseEnter: true ,
  },
  centeredSlides: true,
  allowTouchMove: false,
  simulateTouch: false,
  grabCursor: false,
  // roundLengths: true,
  // observer: true,
  // observeParents: true,

  // breakpoints: {
  //   1700: {
  //     spaceBetween: 80,
  //   },
  //   1250: {
  //     spaceBetween: 40,
  //   },
  // },
});
/*Circle*/
const text = document.querySelector(".text");
text.innerHTML = text.innerText
	.split("")
	.map(
		(char, i) => `<span style="transform:rotate(${i * 10.3}deg)">${char}</span>`
	)
	.join("");
const cursor = document.querySelector(".cursor");
      const cursorBorder = document.querySelector(".cursor-border");
      let pageX = 0;
      let pageY = 0;
      let cursorX = 0;
      let cursorY = 0;
      let newX = 0;
      let newY = 0;

      window.addEventListener("mousemove", (e) => {
        pageX = e.clientX;
        pageY = e.clientY;
      });

      function cursorMove() {
        cursorX += (pageX - cursorX) / 18;
        cursorY += (pageY - cursorY) / 18;
        newX += (pageX - newX) / 6;
        newY += (pageY - newY) / 6;
        cursorBorder.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
        cursor.style.transform = `translate(${newX}px, ${newY}px) translate(-50%, -50%)`;
        requestAnimationFrame(cursorMove);
      }

      cursorMove();
//Loading Screen on/off
//const loadingWrapper = document.querySelector('.loading-wrapper');

//setTimeout(()=>{
  //loadingWrapper.style.opacity = 0;
  //loadingWrapper.style.zIndex = -2222;
//},3000);

window.addEventListener("load", function () {
    setTimeout(function () {
      document.querySelector(".loading-wrapper").classList.add("hide");
    }, 3000); // 3 seconds
  });
