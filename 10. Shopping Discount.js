let price = 2000;
let discount;

if (price >= 2000) {
    discount = 20;
} else {
    discount = 10;
}

let finalPrice = price - (price * discount / 100);

console.log("Original Price:", price);
console.log("Discount:", discount + "%");
console.log("Final Price:", finalPrice);