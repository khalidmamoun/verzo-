// =======================
// العناصر
// =======================
const categoryNavList = document.querySelector('.category_nav_list');
const categoryBtn = document.querySelector('.category_btn');

const cart = document.querySelector(".cart");
const closeCart = document.querySelector(".close_cart");
const iconCart = document.querySelector(".shopping");

const navLinks = document.querySelector('.nav_links');
const openMenuBtn = document.querySelector('.open_menu');
const closeMenuBtn = document.querySelector('.close-menu');

// =======================
// فتح / غلق قائمة الفئات
// =======================
categoryBtn.addEventListener('click', () => {
  categoryNavList.classList.toggle('active');
});

// =======================
// فتح / غلق الكارت
// =======================
iconCart.addEventListener('click', () => {
  cart.classList.toggle('active');
});

closeCart.addEventListener('click', () => {
  cart.classList.remove('active');
});

// =======================
// فتح / غلق المنيو
// =======================
openMenuBtn.addEventListener('click', () => {
  navLinks.classList.add('active');
});

closeMenuBtn.addEventListener('click', () => {
  navLinks.classList.remove('active');
});
