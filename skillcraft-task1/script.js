// Cart Array

let cart = [];

// Total Price

let total = 0;


// Add To Cart Function

function addToCart(productName, productPrice){

    // Add product into cart array

    cart.push({
        name: productName,
        price: productPrice
    });

    // Add total price

    total += productPrice;

    // Update Cart

    displayCart();

}


// Display Cart Function

function displayCart(){

    let cartItems =
    document.getElementById("cart-items");

    let totalPrice =
    document.getElementById("total");

    // Empty previous cart data

    cartItems.innerHTML = "";

    // Loop products

    cart.forEach(function(item, index){

        cartItems.innerHTML += `

        <div style="
            margin-bottom:15px;
            padding:10px;
            border-bottom:1px solid #ccc;
        ">

            <h3>${item.name}</h3>

            <p>
                Price: ₹${item.price}
            </p>

            <button onclick="removeItem(${index})"
            style="
                padding:8px 15px;
                border:none;
                background:red;
                color:white;
                border-radius:5px;
                cursor:pointer;
            ">
                Remove
            </button>

        </div>

        `;

    });

    // Show total

    totalPrice.innerHTML =
    "Total: ₹" + total;

}


// Remove Item Function

function removeItem(index){

    // Remove price from total

    total -= cart[index].price;

    // Remove item from cart

    cart.splice(index, 1);

    // Update cart again

    displayCart();

}


// Place Order Function

function placeOrder(){

    if(cart.length === 0){

        alert("Your cart is empty!");

    }
    else{

        alert("Order placed successfully!");

        // Clear cart

        cart = [];

        total = 0;

        displayCart();

    }

}


// Size Selection

let sizeButtons =
document.querySelectorAll(".sizes button");

sizeButtons.forEach(function(button){

    button.addEventListener("click", function(){

        // Remove active class from all buttons

        sizeButtons.forEach(function(btn){

            btn.style.background = "white";
            btn.style.color = "black";

        });

        // Active selected button

        this.style.background = "#ff3f6c";
        this.style.color = "white";

    });

});


// Search Feature

function searchProduct(){

    let input =
    document.getElementById("search").value.toLowerCase();

    let cards =
    document.querySelectorAll(".card");

    cards.forEach(function(card){

        let title =
        card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(input)){

            card.style.display = "block";

        }
        else{

            card.style.display = "none";

        }

    });

}


// Wishlist Feature

let wishlist = [];

function addToWishlist(product){

    wishlist.push(product);

    alert(product + " added to wishlist!");

}


// Buy Now Feature

function buyNow(product){

    alert(
        "Proceeding to payment for " + product
    );

}


// Dark Mode Toggle

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

}