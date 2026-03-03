/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Show menu */
if(navToggle){
   navToggle.addEventListener('click', () =>{
      navMenu.classList.add('show-menu')
   })
}

/* Hide menu */
if(navClose){
   navClose.addEventListener('click', () =>{
      navMenu.classList.remove('show-menu')
   })
}


/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () =>{
   const navMenu = document.getElementById('nav-menu')
   // When we click on each nav__link, we remove the show-menu class
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))


/*== SWIPER CLOTHING ==*/
let swiperHome = new Swiper('.home--swiper', {
  loop: true,
  grabCursor:true,
  slidesPerView:'auto',

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints:{
   768:{
      slidesPerView: 3,
      centeredSlides:'auto',
   },
   1152:{
      centeredSlides:'auto',
      spaceBetween:-64,
   }
  }
});


/*=============== CHANGE BACKGROUND HEADER ===============*/
const bgHeader = () =>{
   const header = document.getElementById('header')
   // Add the .bg-header class if the bottom scroll of the viewport is greater than 50
   this.scrollY >= 50 ? header.classList.add('bg-header') 
                      : header.classList.remove('bg-header')
}
window.addEventListener('scroll', bgHeader)

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
   origin:'top',
   distance:'60px',
   duration:2500,
   //reset:true //animated
})
sr.reveal(`.home--swiper, .home--footer`)
sr.reveal(`.home--circle`, {scale:1.5, delay:300})
sr.reveal(`.home--subcircle`, {scale:1.5, delay:500})
sr.reveal(`.home--title`, {scale:1, origin:'bottom',delay:1200})
sr.reveal(`.swiper-button-prev, .swiper-button-next`, { origin:'bottom'})