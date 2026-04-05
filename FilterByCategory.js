let buttons = document.querySelectorAll('[data-cat]');
let image_slider = document.getElementById("image_slider");
import { games } from "./Data.js";
import { AficherPanier } from "./Panier.js";
import {setupCartButtons} from './main.js';
// Fonction pour mettre un bouton actif
export function setActiveButton(activeBtn) {
    buttons.forEach(btn => {
        // Retirer toutes les classes actives
        btn.classList.remove(
            "bg-blue-500", 
            "text-white"
        );
        // remettre classes normales
        btn.classList.add(
            "bg-gray-200", 
            "text-black"
        );
    });
    // Ajouter classes actives li clickiti 3lih
    activeBtn.classList.add("bg-blue-500", "text-white");
    activeBtn.classList.remove("bg-gray-200", "text-black");
}
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        // Appliquer style actif
        setActiveButton(btn);
        const category = btn.getAttribute("data-cat");
        if(category === "all"){
            displayGames(games);
        } else {
            const filtered = games.filter(game => game.category === category);
            displayGames(filtered);
        }
        AficherPanier();
        setActiveButton();
        setupCartButtons();
    });
});
export function displayGames(gamesToDisplay){
    image_slider.innerHTML = "";
    gamesToDisplay.forEach(game => {
        image_slider.innerHTML += `
        <div class="bg-white rounded-lg shadow-lg p-4">
            <img src="${game.image}" class="w-full h-48 object-cover rounded-lg">
            <h2 class="text-xl font-bold mt-2">${game.title}</h2>
            <p class="text-gray-600 text-sm">${game.category}</p>
            <p class="text-blue-600 font-semibold">$${game.price}</p>
            <p class="message text-green-500 text-xl"></p>
            <button 
                data_id="${game.id}"
                class="btn_panier mt-2 w-full bg-blue-400 text-white py-2 px-4 rounded hover:bg-blue-500 md:text-[18px]">
                Ajouter au panier <span><i class="fa-solid fa-cart-shopping text-[22px] text-blue-500"></i></span>
            </button>
        </div>
        `;
    });
     setupCartButtons();
}