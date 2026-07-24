// ==========================
// PRODUCT DATA
// ==========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==========================
// SEARCH PRODUCTS
// ==========================

function searchProduct() {

    let input = document.getElementById("search").value.toLowerCase();

    let cards = document.querySelectorAll(".product-card");

    cards.forEach(card => {

        let name = card.querySelector("h3").innerText.toLowerCase();

        if(name.includes(input)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }

    });

}

// ==========================
// ADD TO CART
// ==========================

function addToCart(name, price){

    let item = cart.find(product => product.name === name);

    if(item){

        item.quantity++;

    }else{

        cart.push({
            name:name,
            price:price,
            quantity:1
        });

    }

    localStorage.setItem("cart",JSON.stringify(cart));

    alert(name + " added to cart successfully!");

    updateCartCount();

}

// ==========================
// CART COUNT
// ==========================

function updateCartCount(){

    let total = cart.reduce((sum,item)=>sum+item.quantity,0);

    let counter = document.getElementById("cartCount");

    if(counter){

        counter.innerHTML = total;

    }

}

// ==========================
// LOAD
// ==========================

window.onload = function(){

    updateCartCount();

}