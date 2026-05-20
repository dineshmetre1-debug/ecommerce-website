// ================= LOAD PRODUCTS =================

async function loadProducts() {
    try {
        const response = await fetch('products.json');
        const products = await response.json();
        return products;
    } catch (error) {
        console.error('Error loading products:', error);
        return [];
    }
}

// ================= SHOW PRODUCTS =================

async function showProducts() {
    const products = await loadProducts();
    const productContainer = document.getElementById("products-container");
    
    if (!productContainer) return;
    
    productContainer.innerHTML = '';
    
    products.forEach((product) => {
        productContainer.innerHTML += `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price.toLocaleString()}</p>
            <button onclick="addToCart('${product.name}', ${product.price})">
                Add to Cart
            </button>
        </div>
        `;
    });
}

// Call showProducts when page loads
showProducts();

// ================= ADD TO CART =================

function addToCart(name, price) {

    let cart =
        JSON.parse(localStorage.getItem("cart"))
        || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert(name + " added to cart!");
}

// ================= DISPLAY CART =================

function displayCart(){

    let cart =
    JSON.parse(
    localStorage.getItem("cart"))
    || [];

    let cartItems =
    document.getElementById(
    "cart-items");

    let totalPrice =
    document.getElementById(
    "total-price");

    if(!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price;

        cartItems.innerHTML += `
        <div class="cart-item">

            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
            </div>

            <button
            class="remove-btn"
            onclick="removeItem(${index})">

            Remove
            </button>

        </div>
        `;
    });

    totalPrice.innerText =
    "Total: ₹" + total;
}

// ================= REMOVE ITEM =================

function removeItem(index){

    let cart =
    JSON.parse(
    localStorage.getItem("cart"));

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}

// ================= CHECKOUT TOTAL =================

function checkoutTotal(){

    let cart =
    JSON.parse(
    localStorage.getItem("cart"))
    || [];

    let total = 0;

    cart.forEach(item=>{
        total += item.price;
    });

    let totalElement =
    document.getElementById(
    "checkout-total"
    );

    if(totalElement){
        totalElement.innerText =
        "Total: ₹" + total;
    }
}

// ================= PLACE ORDER =================

let form =
document.getElementById(
"checkout-form"
);

if(form){

    form.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        alert(
        "Order placed successfully!"
        );

        localStorage.removeItem(
        "cart"
        );

        window.location.href =
        "index.html";
    });
}

displayCart();
checkoutTotal();