// Inventory object
const inventory = {
    Laptop: 15,
    Mouse: 42,
    Keyboard: 28,
    Monitor: 9,
    Headphones: 33
};
// Using Object.keys()
console.log("===== Product Names =====");
const productNames = Object.keys(inventory);
productNames.forEach(product => {
console.log(product);
});
// Using Object.values()
const stockValues = Object.values(inventory);
const totalStock = stockValues.reduce((total, stock) => {
    return total + stock;
}, 0);
console.log("\n===== Total Stock =====");
console.log(`Total Stock: ${totalStock} units`);
// Using Object.entries()
console.log("\n===== Current Inventory =====");
Object.entries(inventory).forEach(([product, stock]) => {
    console.log(`${product}: ${stock} units in stock`);
});
// Adding new product
inventory.Camera = 12;
console.log("\n===== Updated Inventory =====");
Object.entries(inventory).forEach(([product, stock]) => {
    console.log(`${product}: ${stock} units in stock`);
});