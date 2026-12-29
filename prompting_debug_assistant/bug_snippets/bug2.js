function calculateDiscount(price, percent) {
    if (price > 0 && percent >= 0) {
        let discount = price * (percent / 100);
        return price - discount;
    
    return price;
}

console.log(calculateDiscount(100, 20));
