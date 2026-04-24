// Slider للصفحة الرئيسية
var swiperMain = new Swiper(".slide_swp", {
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true,
    clickable: true,
  },
});

// Slider للمنتجات في الصفحة الرئيسية
var swiperProducts = new Swiper(".slide_product", {
  slidesPerView: 5,
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 2500,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints:{
    1200: {
      slidesPerView : 4 , 
      spaceBetween : 17
    },
    1000: {
      slidesPerView : 3 , 
      spaceBetween : 15
    },
    700: {
      slidesPerView : 2 , 
      spaceBetween : 13
    },
  
    500: {
      slidesPerView : 2 , 
      spaceBetween : 10
    },
    0: {
      slidesPerView : 1 , 
      spaceBetween : 10
    }
  }
});
