// ===============================
// Jai Bajrang General Store
// script.js
// ===============================

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Sticky Navbar
window.addEventListener("scroll", function () {

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){
        nav.style.position = "sticky";
        nav.style.top = "0";
        nav.style.zIndex = "1000";
    }

});

// Welcome Message
window.onload = function(){

    setTimeout(function(){

        document.getElementById("welcome-banner").classList.add("hide-banner");

    },3000);

};

// Back To Top Button

const button = document.createElement("button");

button.innerHTML="⬆";

button.style.position="fixed";
button.style.right="20px";
button.style.bottom="20px";
button.style.width="50px";
button.style.height="50px";
button.style.borderRadius="50%";
button.style.border="none";
button.style.background="#d50000";
button.style.color="#fff";
button.style.fontSize="22px";
button.style.cursor="pointer";
button.style.display="none";

document.body.appendChild(button);

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        button.style.display="block";

    }else{

        button.style.display="none";

    }

});

button.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};
// Product Search

const search = document.getElementById("searchBox");

if(search){

search.addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let cards=document.querySelectorAll(".card");

cards.forEach(card=>{

let text=card.innerText.toLowerCase();

if(text.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}
// Shopping Cart

let count = 0;

const cart = document.getElementById("cart-count");

document.querySelectorAll(".add-cart").forEach(button=>{

button.onclick=function(){

count++;

cart.innerHTML=count;

alert("Product Added Successfully!");

}

});
const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let mobile = document.getElementById("mobile").value;
    let order = document.getElementById("order").value;

    let message =
`🙏 Jai Bajrang General Store

Name: ${name}

Mobile: ${mobile}

Order:
${order}`;

    let whatsappNumber = "+919263747538"; // यहाँ अपना 10 अंकों वाला WhatsApp नंबर लिखें

    let url =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url,"_blank");

});