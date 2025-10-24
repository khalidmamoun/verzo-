let category_nav_list = document.querySelector('.category_nav_list');

function open_category_nav_list() {
  category_nav_list.classList.toggle('active');
}

document.querySelector('.category_btn').addEventListener('click', open_category_nav_list);








