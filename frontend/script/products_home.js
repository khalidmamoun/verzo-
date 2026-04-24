// -----------------JSON جلب البيانات من  -----------------
fetch('../../backend/products.json')
    .then(response => response.json())
    .then(data => {

        // ----------------- اختيار الحاويات -----------------
        const items_sale = document.getElementById('swiper_items_sale');
        const Electronics = document.getElementById('swiper_electronics');
        const Mobile = document.getElementById('swiper_mobiles');
        const appliances = document.getElementById('swiper_appliances');

        // ----------------- عرض كل المنتجات حسب التصنيف -----------------
        renderAllProducts(data);

        // ----------------- ربط أزرار Add To Cart بالحدث -----------------
        setupAddToCartButtons(data);

        // ----------------- تفعيل أزرار المنتجات الموجودة مسبقًا في LocalStorage -----------------
        activateExistingCartButtons();

    });

// ----------------- إضافة المنتج للسلة -----------------
function AddToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // التحقق إذا المنتج موجود بالفعل في السلة
    const exists = cart.some(item => item.id == product.id);

    if (!exists) {
        cart.push({ ...product, quantity: 1 });  // ...product = كل بيانات المنتج، quantity = 1
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // تحديث الزر لكل النسخ المرتبطة بالمنتج في الصفحة
    const makeActiveInCart = document.querySelectorAll(`.btn_add_cart[data-id="${product.id}"]`);
    makeActiveInCart.forEach(btn => {
        btn.classList.add("active");
        btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Item In Cart`;
    });

    // تحديث السلة بعد الإضافة
    updateCart();
  // ----------------- ربط أزرار زيادة ونقصان الكمية -----------------
    counterIncreaseDecrease(); 

}

// ----------------- تحديث السلة -----------------
function updateCart() {
  const getCartContainer = document.getElementById("cart_items");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let totalPrice = 0; 
  let totalCount = 0; 

  getCartContainer.innerHTML = "";

  cart.forEach((item, index) => {
    // حساب السعر الإجمالي لكل عنصر
    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;
    totalCount += item.quantity;

    // عرض المنتج داخل السلة
    getCartContainer.innerHTML += `
      <div class="item_cart">
        <img src="${item.image}" alt="">
        <div class="container">
          <h4>${item.name}</h4>
          <p class="price_cart">$${itemTotal}</p>
          <div class="quantity_control">
            <button class="decrease_quatity" data-index="${index}">-</button>
            <span class="quantity">${item.quantity}</span>
            <button class="increase_quatity" data-index="${index}">+</button>
          </div>
        </div>
        <button class="delete_item" data-index="${index}">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `;
  });

  // تحديث الإجمالي في الهيدر أو في الجزء السفلي من السلة
  const addPriceInCart = document.querySelector(".price_cart_total"); 
  const counterItemInCart = document.querySelector(".count_item_cart"); 
  const counterIconHeader = document.querySelector(".count_item_header"); 

  if (addPriceInCart) addPriceInCart.innerHTML = `$${totalPrice.toFixed(2)}`;
  if (counterItemInCart) counterItemInCart.innerHTML = `${totalCount}`;
  if (counterIconHeader) counterIconHeader.innerHTML = `${totalCount}`;

  // ربط أزرار الحذف
  const deleteBtnInCart = document.querySelectorAll(".delete_item");
  deleteBtnInCart.forEach(btn => {
    btn.addEventListener("click", e => {
      const indexItem = e.target.closest(".delete_item").getAttribute("data-index");
      removeFromCart(indexItem);
    });
  });
}


// ----------------- حذف منتج من السلة -----------------
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // حفظ id المنتج قبل الحذف
    const removedProductId = cart[index].id;

    // حذف المنتج من السلة
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));

    // إعادة كل أزرار هذا المنتج لحالتها الافتراضية
    const buttons = document.querySelectorAll(`.btn_add_cart[data-id="${removedProductId}"]`);
    buttons.forEach(btn => {
        btn.classList.remove("active");
        btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Add To Cart`;
    });

    // تحديث السلة بعد الحذف
    updateCart();
}


// ----------------- تحديث السلة عند أول تحميل -----------------
updateCart();


// ----------------- دالة لإضافة أي منتج للـ DOM -----------------
function renderProduct(product, container) {
    // حساب السعر القديم والخصم لو موجود
    const old_price_parg = product.old_price ? `<p class="old_price"><span>$ ${product.old_price}</span></p>` : "";
    const old_price_parg_div = product.old_price ? `<span class="sale_present">%${Math.floor((product.old_price - product.price) / product.old_price * 100)}</span>` : "";

    // إضافة المنتج للـ container المناسب
    container.innerHTML += `
<div class="swiper-slide product">
  ${old_price_parg_div}
  <div class="img_product">
    <a href="#"><img src="${product.image}" alt="product"></a>
  </div>
  <div class="stars">
    <i class="fa-solid fa-star"></i>
    <i class="fa-solid fa-star"></i>
    <i class="fa-solid fa-star"></i>
    <i class="fa-solid fa-star"></i>
    <i class="fa-solid fa-star"></i>
  </div>
  <p class="product_name"><a href="#">${product.name}</a></p>
  <div class="price">
    <p><span>$ ${product.price}</span></p>
    ${old_price_parg}
  </div>
  <div class="icons">
    <span class="btn_add_cart" data-id="${product.id}">
      <i class="fa-solid fa-cart-shopping"></i>
      Add To Cart
    </span>
    <span class="icon_product">
      <i class="fa-solid fa-heart"></i>
    </span>
  </div>
</div>`;
}


// ----------------- عرض كل المنتجات حسب التصنيف -----------------
function renderAllProducts(data) {
    const items_sale = document.getElementById('swiper_items_sale');
    const Electronics = document.getElementById('swiper_electronics');
    const Mobile = document.getElementById('swiper_mobiles');
    const appliances = document.getElementById('swiper_appliances');

    data.forEach(product => {
        if (product.old_price) renderProduct(product, items_sale);         // منتجات عليها خصم
        if (product.category === "electronics") renderProduct(product, Electronics);
        if (product.category === "mobiles") renderProduct(product, Mobile);
        if (product.category === "appliances") renderProduct(product, appliances);
    });
}


// ----------------- ربط أزرار Add To Cart بالحدث -----------------
function setupAddToCartButtons(data) {
    const btnAddToCart = document.querySelectorAll(".btn_add_cart");
    btnAddToCart.forEach(btn => {
        btn.addEventListener("click", e => {
            const productId = e.target.closest(".btn_add_cart").getAttribute("data-id");
            const selectedProduct = data.find(product => product.id == productId);
            AddToCart(selectedProduct);
        });
    });
}

// ----------------- تفعيل أزرار المنتجات الموجودة مسبقًا في LocalStorage -----------------
function activateExistingCartButtons() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.forEach(item => {
        const makeActiveInCart = document.querySelectorAll(`.btn_add_cart[data-id="${item.id}"]`);
        makeActiveInCart.forEach(btn => {
            btn.classList.add("active");
            btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Item In Cart`;
        });
    });
}
// ----------------- ربط أزرار زيادة ونقصان الكمية -----------------
function counterIncreaseDecrease() {
    const increase = document.querySelectorAll(".increase_quatity");
    const decrease = document.querySelectorAll(".decrease_quatity");

    // زيادة الكمية
    increase.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const itemIndex = e.target.getAttribute("data-index");
            increaseQuantity(itemIndex);
        });
    });

    // نقصان الكمية
    decrease.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const itemIndex = e.target.getAttribute("data-index");
            decreaseQuantity(itemIndex);
        });
    });

    // زيادة الكمية
function increaseQuantity(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart[index].quantity += 1;
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
    counterIncreaseDecrease(); // تفعيل الأزرار بعد تحديث السلة
}

// نقصان الكمية
function decreaseQuantity(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart[index].quantity > 1) { // يمنع العدد من الوصول للصفر
        cart[index].quantity -= 1;
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCart();
        counterIncreaseDecrease(); // تفعيل الأزرار بعد تحديث السلة
    }
}
}
// استدعاء الدالة بعد أول تحميل
counterIncreaseDecrease();









