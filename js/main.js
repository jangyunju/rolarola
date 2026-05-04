// Visual (메인 배너) Swiper
const visualSwiper = new Swiper('.visual-swiper', {
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    speed: 800,
    effect: 'fade',
    fadeEffect: {
        crossFade: true,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});

// NEW ARRIVALS Swiper
const newSwiper = new Swiper('.new-swiper', {
    slidesPerView: 4,
    spaceBetween: 32,
    loop: true,
    speed: 600,
    navigation: {
        nextEl: '.new .swiper-button-next',
        prevEl: '.new .swiper-button-prev',
    },
});
