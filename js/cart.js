let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");

const grandTotal = document.getElementById("grandTotal");

// =======================
// DISPLAY CART
// =======================

function displayCart(){

    if(!cartItems) return;

    cartItems.innerHTML="";

    let total=0;

    cart.forEach((item,index)=>{

        let subtotal=item.price*item.quantity;

        total+=subtotal;

        cartItems.innerHTML += `

        <tr>

        <td>${item.name}</td>

        <td>₹${item.price}</td>

        <td>

        <button onclick="decrease(${index})">-</button>

        ${item.quantity}

        <button onclick="increase(${index})">+</button>

        </td>

        <td>₹${subtotal}</td>

        <td>

        <button onclick="removeItem(${index})">

        Remove

        </button>

        </td>

        </tr>

        `;

    });

    grandTotal.innerHTML=total;

}

// =======================
// INCREASE
// =======================

function increase(index){

    cart[index].quantity++;

    saveCart();

}

// =======================
// DECREASE
// =======================

function decrease(index){

    if(cart[index].quantity>1){

        cart[index].quantity--;

    }else{

        cart.splice(index,1);

    }

    saveCart();

}

// =======================
// REMOVE ITEM
// =======================

function removeItem(index){

    cart.splice(index,1);

    saveCart();

}

// =======================
// SAVE
// =======================

function saveCart(){

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();

}

// =======================
// CHECKOUT
// =======================

function checkout(){

    if(cart.length==0){

        alert("Cart is Empty");

        return;

    }

    alert("Order Placed Successfully!");

    cart=[];

    saveCart();

}

displayCart();