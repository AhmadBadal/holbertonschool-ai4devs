/**
 * Add tax to an item price.
 */
function addTax(price, tax) {
    return Number(price) + Number(tax);
}

let itemPrice = "50";
let taxAmount = 10;
let total = addTax(itemPrice, taxAmount);
console.log("Item price:", itemPrice);
console.log("Tax amount:", taxAmount);
console.log("Total price:", total);
