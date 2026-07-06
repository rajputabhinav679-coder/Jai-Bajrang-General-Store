// ======================================
// Jai Bajrang General Store
// script.js - Part 1
// ======================================

// ---------- Local Storage ----------

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const DELIVERY = 40;
const COUPON = "SAVE10";
let discount = 0;

// ---------- Welcome Banner ----------

window.addEventListener("load", function () {

    const banner = document.getElementById("welcome-banner");

    if (banner) {

        setTimeout(function () {

            banner.classList.add("hide-banner");

        }, 3000);

    }

    updateCart();
    updateWishlist();

});

// ---------- Product Search ----------

const searchBox = document.getElementById("searchBox");

if (searchBox) {

    searchBox.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".card");

        cards.forEach(function(card){

            if(card.innerText.toLowerCase().includes(value)){

                card.style.display = "";

            }else{

                card.style.display = "none";

            }

        });

    });

}
// ======================================
// Shopping Cart Functions
// ======================================

// Product Add
function addToCart(name, price, image){

    let item = cart.find(p => p.name === name);

    if(item){

        item.qty++;

    }else{

        cart.push({
            name: name,
            price: price,
            image: image,
            qty: 1
        });

    }

    saveCart();

    showMessage("✅ " + name + " Cart me Add ho gaya");

}

// Save Cart
function saveCart(){

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCart();

}

// Increase Quantity
function increaseQty(index){

    cart[index].qty++;

    saveCart();

}

// Decrease Quantity
function decreaseQty(index){

    if(cart[index].qty > 1){

        cart[index].qty--;

    }else{

        removeItem(index);

    }

    saveCart();

}

// Remove Product
function removeItem(index){

    if(confirm("Kya aap is Product ko Remove karna chahte hain?")){

        cart.splice(index,1);

        saveCart();

    }

}

// Clear Cart
function clearCart(){

    if(confirm("Pure Cart ko Empty karna hai?")){

        cart = [];

        saveCart();

    }

}
// ======================================
// Update Cart
// ======================================

function updateCart(){

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const subtotalEl = document.getElementById("subtotal");
    const deliveryEl = document.getElementById("delivery");
    const discountEl = document.getElementById("discount");
    const totalEl = document.getElementById("total-price");

    // Agar Cart section page me nahi hai
    if(!cartItems){

        if(cartCount){
            cartCount.innerText = cart.length;
        }

        return;
    }

    cartItems.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item,index)=>{

        subtotal += item.price * item.qty;

        const li = document.createElement("li");

        li.innerHTML = `

        <img src="${item.image}" width="60" height="60">

        <span style="flex:1;">
            <b>${item.name}</b><br>
            ₹${item.price}
        </span>

        <button onclick="decreaseQty(${index})">-</button>

        <span>${item.qty}</span>

        <button onclick="increaseQty(${index})">+</button>

        <strong>
        ₹${item.price * item.qty}
        </strong>

        <button
        onclick="removeItem(${index})"
        class="remove-btn">
        ❌
        </button>

        `;

        cartItems.appendChild(li);

    });

    let total = subtotal + DELIVERY - discount;

    if(total < 0){
        total = 0;
    }

    if(cartCount){
        cartCount.innerText = cart.length;
    }

    if(subtotalEl){
        subtotalEl.innerText = subtotal;
    }

    if(deliveryEl){
        deliveryEl.innerText = DELIVERY;
    }

    if(discountEl){
        discountEl.innerText = discount;
    }

    if(totalEl){
        totalEl.innerText = total;
    }

}
// ======================================
// Wishlist Functions
// ======================================

// Wishlist me Product Add
function addToWishlist(name){

    if(wishlist.includes(name)){

        showMessage("❤️ Product pehle se Wishlist me hai");
        return;

    }

    wishlist.push(name);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    updateWishlist();

    showMessage("❤️ " + name + " Wishlist me Add ho gaya");

}

// Wishlist Update
function updateWishlist(){

    const wishlistItems = document.getElementById("wishlist-items");

    if(!wishlistItems) return;

    wishlistItems.innerHTML = "";

    wishlist.forEach((item,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `
            <span>${item}</span>

            <button class="remove-btn"
            onclick="removeWishlist(${index})">
            ❌ Remove
            </button>
        `;

        wishlistItems.appendChild(li);

    });

}

// Wishlist se Remove
function removeWishlist(index){

    wishlist.splice(index,1);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    updateWishlist();

    showMessage("🗑️ Wishlist se Remove ho gaya");

}
// ======================================
// Coupon & Checkout
// ======================================

// Coupon Apply
function applyCoupon(){

    const couponInput = document.getElementById("coupon");

    if(!couponInput) return;

    let code = couponInput.value.trim().toUpperCase();

    if(code === COUPON){

        discount = 100;

        showMessage("🎉 Coupon Applied Successfully");

    }else{

        discount = 0;

        showMessage("❌ Invalid Coupon");

    }

    updateCart();

}

// WhatsApp Checkout
function checkout(){

    if(cart.length === 0){

        alert("🛒 Cart Empty!");

        return;

    }

    let subtotal = 0;

    let message = "🛒 *Jai Bajrang General Store*%0A%0A";

    cart.forEach(item=>{

        subtotal += item.price * item.qty;

        message +=
`${item.name} × ${item.qty} = ₹${item.price * item.qty}%0A`;

    });

    let total = subtotal + DELIVERY - discount;

    if(total < 0){
        total = 0;
    }

    message += "%0A------------------------";
    message += `%0ASubtotal : ₹${subtotal}`;
    message += `%0ADelivery : ₹${DELIVERY}`;
    message += `%0ADiscount : ₹${discount}`;
    message += `%0A*Total : ₹${total}*`;

    window.open(
        "https://wa.me/919263747538?text=" + message,
        "_blank"
    );

}
// ======================================
// Toast Notification
// ======================================

function showMessage(message){

    let oldToast = document.querySelector(".toast");

    if(oldToast){
        oldToast.remove();
    }

    let toast = document.createElement("div");

    toast.className = "toast";

    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(function(){

        toast.remove();

    },2500);

}

// ======================================
// Back To Top Button
// ======================================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.onclick = function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

window.addEventListener("scroll",function(){

    if(window.scrollY > 300){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

// ======================================
// Dark Mode
// ======================================

function toggleDarkMode(){

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark")
        ? "dark"
        : "light"
    );

}

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark");

}

// ======================================
// Save Cart Before Leaving
// ======================================

window.addEventListener("beforeunload",function(){

    localStorage.setItem("cart",JSON.stringify(cart));

    localStorage.setItem("wishlist",JSON.stringify(wishlist));

});

// ======================================
// End of Script
// ======================================