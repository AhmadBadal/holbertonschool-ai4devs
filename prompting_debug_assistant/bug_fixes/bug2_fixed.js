/**
 * Calculate discounted price.
 */
function calculateDiscount(price, percent) {
    if (price > 0 && percent >= 0) {
        let discount = price * (percent / 100);
        return price - discount;
    }
    return price;
}

const finalPrice = calculateDiscount(100, 20);
console.log("Final price:", finalPrice);
