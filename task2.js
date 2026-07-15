// Filter object
const filters = {
    category: "electronics",
    maxPrice: "500",
    brand: "Samsung",
};
// Using URLSearchParams
const params = new URLSearchParams(filters);
const fullURL = `https://shop.com/products?${params.toString()}`;
console.log("===== Full URL =====");
console.log(fullURL);
// Parse the query string back
// Print each key and value separately
console.log("\n===== Filter Parameters =====");
const parsedParams = new URLSearchParams(params);
parsedParams.forEach((value, key) => {
    console.log(`${key}: ${value}`);
});
// Check if maxPrice exists
console.log("\n===== Price Filter Status =====");
if (parsedParams.has("maxPrice")) {
    console.log(`Price filter is active: PKR ${parsedParams.get("maxPrice")}`);
}
else {
    console.log("Price filter is not active.");
}
