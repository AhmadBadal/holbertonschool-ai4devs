function addTax(price, tax) {
    return price + tax;
}

let itemPrice = "50";
let taxAmount = 10;
let total = addTax(itemPrice, taxAmount);
console.log("Total price:", total);
