const products = [
    { id: 1, name: "Laptop", price: 45000, stock: 5 },
    { id: 2, name: "Mouse", price: 500, stock: 10 },
    { id: 3, name: "Keyboard", price: 1500, stock: 8 },
    { id: 4, name: "Monitor", price: 12000, stock: 0 },
    { id: 5, name: "Headphones", price: 2000, stock: 6 }
];

const cart = [];
// Task 1
console.log("First Product:", products[0]);

console.log("Product Name:", products[0].name);

console.log("Total Products:", products.length);

const outOfStock = products.filter(p => p.stock === 0);

console.log("Out of stock:", outOfStock[0].name);
// Task 2
console.log("\nAll Products:");

for (const product of products) {
    console.log(`${product.name} - Rs.${product.price}`);
}
// Task 3
const names = products.map(product => product.name);

console.log("\nProduct Names:", names);
// Task 4
const affordable = products.filter(product => product.price <= 2000);

console.log("\nAffordable Products:");

for (const product of affordable) {
    console.log(`${product.name} - Rs.${product.price}`);
}
// Task 5
const product = products.find(p => p.id === 3);

if (product) {
    console.log("\nProduct Found:", product);
} else {
    console.log("Product not found");
}

const missing = products.find(p => p.id === 100);

if (missing) {
    console.log(missing);
} else {
    console.log("Product not found");
}
// Task 6
const available = products.filter(p => p.stock > 0);

console.log("\nAvailable Products:");

available.forEach(p => console.log(p.name));
// Task 7

console.log("\nProducts using destructuring:");

for (const { name, price } of products) {
    console.log(`${name} - Rs.${price}`);
}

const [first, second] = products;

console.log("First Product:", first.name);
console.log("Second Product:", second.name);
// Task 8
function addToCart(id) {

    const product = products.find(p => p.id === id);

    if (!product) {
        console.log("Product not found");
        return;
    }

    if (product.stock <= 0) {
        console.log("Out of stock");
        return;
    }

    cart.push({
        id: product.id,
        name: product.name,
        price: product.price
    });

    product.stock--;

    console.log(product.name + " added to cart.");
}
addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);
// Task 9
function displayCart() {

    console.log("\nShopping Cart:");

    cart.forEach(({ name, price }, index) => {
        console.log(`${index + 1}. ${name} - Rs.${price}`);
    });

}

displayCart();
// Task 10
function generateBill() {

    let total = 0;

    for (const item of cart) {
        total += item.price;
    }

    const discount = total * 0.10;

    const finalTotal = total - discount;

    console.log("\n----- FINAL BILL -----");

    console.log("Subtotal: Rs." + total.toFixed(2));

    console.log("Discount (10%): Rs." + discount.toFixed(2));

    console.log("Final Total: Rs." + finalTotal.toFixed(2));
}

generateBill();
// Fresh inventory for practice
const originalProducts = [
    { id: 1, name: "Laptop", price: 45000, stock: 5 },
    { id: 2, name: "Mouse", price: 500, stock: 10 },
    { id: 3, name: "Keyboard", price: 1500, stock: 8 },
    { id: 4, name: "Monitor", price: 12000, stock: 0 },
    { id: 5, name: "Headphones", price: 2000, stock: 6 }
];

// Task 11 - push()
let p = originalProducts.map(x => ({ ...x }));

p.push({ id: 6, name: "Charger", price: 700, stock: 12 });

console.log("\nTask 11:", p.length, "products");
console.log("Last Product:", p[p.length - 1].name);


// Task 12 - pop()
p = originalProducts.map(x => ({ ...x }));

let removed = p.pop();

console.log("\nTask 12: Removed", removed.name);
console.log("Remaining:", p.length);


// Task 13 - unshift()
p = originalProducts.map(x => ({ ...x }));

p.unshift({ id: 6, name: "Charger", price: 700, stock: 12 });

console.log("\nTask 13: First Product:", p[0].name);
console.log("Total:", p.length);


// Task 14 - shift()
p = originalProducts.map(x => ({ ...x }));

removed = p.shift();

console.log("\nTask 14: Removed", removed.name);
console.log("Remaining:", p.length);


// Task 15 - slice()
p = originalProducts.map(x => ({ ...x }));

let firstThree = p.slice(0, 3);

console.log("\nTask 15:", firstThree.map(x => x.name));
console.log("Original Length:", p.length);


// Task 16 - splice()
p = originalProducts.map(x => ({ ...x }));

removed = p.splice(2, 1);

console.log("\nTask 16: Removed", removed[0].name);
console.log("Remaining:", p.length);


// Task 17 - for...in
const mouse = originalProducts.find(x => x.id === 2);

console.log("\nTask 17: Mouse Details:");

for (let key in mouse) {
    console.log(key + ": " + mouse[key]);
}


// Task 18 - map()
p = originalProducts.map(x => ({ ...x }));

let discountedProducts = p.map(product => ({
    ...product,
    price: product.price * 0.9
}));

console.log("\nTask 18: Discounted Products:");

discountedProducts.forEach(product => {
    console.log(`${product.name}: Rs.${product.price}`);
});
// Object Manipulation

let mouseProduct = {
    id: 2,
    name: "Mouse",
    price: 500,
    stock: 10
};

// Add category
mouseProduct.category = "Electronics";

console.log("\nAfter adding category:", mouseProduct);

// Update price
mouseProduct.price = 550;

console.log("\nAfter updating price:", mouseProduct);

// Delete category
delete mouseProduct.category;

console.log("\nAfter deleting category:", mouseProduct);