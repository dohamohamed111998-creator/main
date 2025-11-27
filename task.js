/* ===== Products ===== */
const PRODUCTS = [
  {id:1, title:"Concrete Candle Holder", price:25, img:"./img/product1.jpg", category:"concrete"},
  {id:2, title:"Natural Soy Candle", price:18, img:"./img/product2.jpg", category:"candle"},
  {id:3, title:"Concrete Tray", price:35, img:"./img/product3.jpg", category:"concrete"},
  {id:4, title:"Scented Candle Jar", price:20, img:"./img/product4.jpg", category:"candle"},
  {id:5, title:"Concrete Vase", price:40, img:"./img/product5.jpg", category:"concrete"},
  {id:6, title:"Handmade Pillar Candle", price:22, img:"./img/product6.jpg", category:"candle"},
];

/* ===== Render Products with Filter & Animations ===== */
function renderProducts(category="all"){
  const box = document.getElementById("productList");
  if(!box) return;

  let filtered = PRODUCTS;
  if(category !== "all"){
    filtered = PRODUCTS.filter(p => p.category === category);
  }

  box.innerHTML = filtered.map((p,index)=>`
    <div class="product" style="animation-delay:${index * 0.1}s">
      <img src="${p.img}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", ()=> renderProducts());

/* ===== Cart ===== */
const CART = JSON.parse(localStorage.getItem("cart") || "[]");

function addToCart(id){
  const product = PRODUCTS.find(p=>p.id===id);
  if(product){
    CART.push(product);
    localStorage.setItem("cart", JSON.stringify(CART));
    alert(`${product.title} added to cart!`);
  }
}

/* ===== Contact Form WhatsApp ===== */
function sendMessage(e){
  e.preventDefault();

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let msg = document.getElementById("msg").value;

  let text =
`Hello, I am ${name}
Message:
${msg}`;

  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`);
}
