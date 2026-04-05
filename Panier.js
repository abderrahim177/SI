import { games } from "./Data.js";
import { getCart } from "./main.js";
import { saveCart } from "./main.js";

let cart_icon = document.getElementById('cart_icon');
let cart_modal = document.getElementById('cart_modal');
let close_cart = document.getElementById('close_cart');
let cart_count = document.getElementById('cart_count');
let cart_items = document.getElementById('cart_items');

cart_count.innerHTML = getCart().length;

// === FUNCTION FLY TO CART ===
function flyToCart(img) {
    const clone = img.cloneNode(true);
    clone.style.position = 'absolute';
    clone.style.width = img.offsetWidth + 'px';
    clone.style.height = img.offsetHeight + 'px';
    const rect = img.getBoundingClientRect();
    clone.style.top = rect.top + 'px';
    clone.style.left = rect.left + 'px';
    clone.style.transition = 'all 0.8s ease-in-out';
    clone.style.zIndex = 1000;
    clone.style.borderRadius = '0.5rem';
    clone.style.pointerEvents = 'none';
    document.body.appendChild(clone);

    const cartRect = cart_icon.getBoundingClientRect();

    clone.offsetWidth; // force reflow

    clone.style.top = cartRect.top + 'px';
    clone.style.left = cartRect.left + 'px';
    clone.style.width = '30px';
    clone.style.height = '30px';
    clone.style.opacity = '0.5';

    clone.addEventListener('transitionend', () => {
        clone.remove();
    });
}

// === FUNCTION AFFICHER PANIER ===
export function AficherPanier(id){
    let cart = getCart();
    let game = games.find(g => g.id === id);
    let existing = cart.find(item => item.id === id);

    if (existing){
        existing.quantity += 1;
        saveCart(cart);
        updateTotal();
        return;
    } else {
        cart.push({...game, quantity: 1}); // add quantity
        saveCart(cart);
        cart_count.innerHTML = cart.length;

        // === ANIMATION FLY TO CART ===
        let gameImg = document.querySelector(`img[src="${game.image}"]`);
        if(gameImg) flyToCart(gameImg);

        cart_items.innerHTML += `
        <div id="product" class="flex flex-col md:flex-row w-full items-center justify-between gap-4 border-b bg-gray-200 p-3 rounded-lg shadow cursor-pointer">
            <div class="flex items-center gap-3 w-full md:w-auto">
                <img src="${game.image}" class="w-20 h-20 md:w-24 md:h-24 object-cover rounded">
                <div>
                    <h3 class="text-sm text-black md:text-md font-bold">${game.title}</h3>
                    <p class="text-gray-600 text-xs md:text-sm">${game.category}</p>
                    <p class="text-blue-600 font-semibold text-sm md:text-md">$${game.price}</p>
                </div>
            </div>

            <div class="flex items-center justify-between w-full md:w-auto gap-3">
                <div class="flex items-center gap-2">
                    <button class="moins text-black text-sm md:text-lg px-3 py-2 bg-gray-400 rounded hover:bg-gray-500">-</button>
                    <p class="counter text-sm md:text-lg text-black font-semibold">1</p>
                    <button class="plus text-black text-sm md:text-lg px-3 rounded bg-gray-400 hover:bg-gray-500">+</button>
                </div>
                <i id="delete_item" data-id="${game.id}" class="fa-solid fa-trash text-red-500 hover:text-red-700 cursor-pointer text-lg"></i>
            </div>
        </div>`;
    }
    updateTotal();
}

// === CART ITEMS EVENTS ===
cart_items.addEventListener('click', (e) => {
    // PLUS
    if (e.target.classList.contains('plus')) {
        let counter = e.target.parentElement.querySelector('.counter');
        let value = parseInt(counter.innerHTML);
        counter.innerHTML = value + 1;
        updateTotal();
    }

    // MOINS
    if (e.target.classList.contains('moins')) {
        let counter = e.target.parentElement.querySelector('.counter');
        let value = parseInt(counter.innerHTML);
        if (value > 1) counter.innerHTML = value - 1;
        updateTotal();
    }

    // DELETE ITEM
    if (e.target.id === 'delete_item') {
        let id = parseInt(e.target.getAttribute('data-id'));
        let cart = getCart();
        let index = cart.findIndex(item => item.id === id);
        if (index !== -1) cart.splice(index, 1);
        saveCart(cart);
        e.target.closest('#product').remove();
        cart_count.innerHTML = cart.length;
        updateTotal();
    }
});

// === CART MODAL ===
cart_icon.onclick = () => cart_modal.classList.remove('hidden');
close_cart.onclick = () => cart_modal.classList.add('hidden');

// === COMMANDER ===
let commander = document.getElementById('commander');
commander.addEventListener('click', () => {
    updateTotal();
    if(Somme <= 0){
        Commander();
  Swal.fire({
  title: 'Erreur !',
  html: `
    <div style="text-align:center">
      <img src="https://cdn-icons-png.flaticon.com/512/463/463612.png" width="70">
      <p style="margin-top:10px">Le panier est vide ou invalide ❌</p>
    </div>
  `,
  showConfirmButton: false,
  timer: 2000,
  timerProgressBar: true,

  background: "rgba(255,255,255,0.85)",
  backdrop: "rgba(0,0,0,0.6)",
  color: "#1f2937",

  showClass: {
    popup: "animate__animated animate__zoomIn"
  },
  hideClass: {
    popup: "animate__animated animate__fadeOutDown"
  }
});
    } else {
        Commander();
        Swal.fire({
 title: 'Succès !',
  html: `
    <div style="text-align:center">
      <img src="https://cdn-icons-png.flaticon.com/512/845/845646.png" width="70">
      <p style="margin-top:10px">Votre commande a été effectuée avec succès ✅</p>
    </div>
  `,
  showConfirmButton: false,
  timer: 2000,
  timerProgressBar: true,

  background: "rgba(255,255,255,0.85)",
  backdrop: "rgba(0,0,0,0.6)",
  color: "#1f2937",

  showClass: {
    popup: "animate__animated animate__zoomIn"
  },
  hideClass: {
    popup: "animate__animated animate__fadeOutDown"
  }
});
        CloseCart();
    }
});

function Commander(){
    cart_items.innerHTML = "";
    localStorage.removeItem('cart');
    cart_count.innerHTML = 0;
    updateTotal();
}

function CloseCart(){
    cart_modal.classList.add('hidden');
}

// === LOAD CART FROM LOCALSTORAGE ===
function loadCart() {
    let cart = getCart();
    cart_items.innerHTML = "";
    cart.forEach(game => {
        cart_items.innerHTML += `
        <div id="product" class="mt-[20px] flex flex-col md:flex-row items-center justify-between gap-4 border-b bg-gray-100 p-3 rounded-lg shadow">
            <div class="flex items-center gap-3 w-full md:w-auto">
                <img src="${game.image}" class="w-20 h-20 md:w-24 md:h-24 object-cover rounded">
                <div>
                    <h3 class="text-sm md:text-md font-bold">${game.title}</h3>
                    <p class="text-gray-600 text-xs md:text-sm">${game.category}</p>
                    <p class="text-blue-600 font-semibold text-sm md:text-md">$${game.price}</p>
                </div>
            </div>
            <div class="flex items-center justify-between w-full md:w-auto gap-3">
                <div class="flex items-center gap-2">
                    <button class="moins bg-gray-400 text-white px-3 py-1 rounded">-</button>
                    <p class="counter font-semibold">${game.quantity || 1}</p>
                    <button class="plus bg-gray-400 text-white px-3 py-1 rounded">+</button>
                </div>
                <i id="delete_item" data-id="${game.id}" class="fa-solid fa-trash text-red-500 cursor-pointer"></i>
            </div>
        </div>`;
    });
}

let Somme = 0;
if(getCart().length > 0) loadCart();
updateTotal();

// === UPDATE TOTAL ===
function updateTotal() {
    let total = 0;
    let items = cart_items.querySelectorAll('.flex.flex-col');
    items.forEach(item => {
        let priceText = item.querySelector('.text-blue-600').innerText;
        let price = parseFloat(priceText.replace('$',''));
        let quantity = parseInt(item.querySelector('.counter').innerText);
        total += price * quantity;
    });
    Somme = total;
    document.getElementById('cart_total').innerText = total.toFixed(2);
}

export { cart_icon, cart_modal, close_cart, cart_count };