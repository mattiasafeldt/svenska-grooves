"use strict";

const deliveryForm = document.querySelector("#delivery-form");
const contactForm = document.querySelector("#contact-form");

deliveryForm?.addEventListener("submit", (event) => {
event.preventDefault();

if (!document.querySelector("#basket .item-text")) {
    alert("Lägg en skiva i varukorgen!");
    return;
}
alert("Din beställning är mottagen!");
// Rensar varukorg när beställning är mottagen
emptyBasket(false);
deliveryForm.reset();
});

contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    document.querySelector("#contact-status").textContent = "Tack för din fråga!";
});