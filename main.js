"use strict";

const deliveryForm = document.querySelector("#delivery-form");

deliveryForm.addEventListener("submit", (event) => {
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