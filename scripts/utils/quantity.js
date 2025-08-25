import { cart } from "../../data/cart.js";

export function updateCartQuantity () {
  let cartQuantity = 0;
  let innerHTML = '';

    cart.forEach((cartItem) => {cartQuantity += cartItem.quantity;});

    if (cartQuantity <= 99) {
        return cartQuantity;}
    else {
        cartQuantity = '+99';}
    //Handler for big numbers.
    return cartQuantity;
}