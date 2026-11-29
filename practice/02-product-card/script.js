// Task 2: productCard (Easy)
// Show the data of the product object inside the card.
//
// - Select the elements with querySelector.
// - Do not change the product object.
// - The price text is the number, a space and "OMR".
//
// Expected result:
// The card shows "Keyboard", "12 OMR" and "In stock: 5".

const product = { name: "Keyboard", price: 12, stock: 5 };

// your code
const pName = document.querySelector('.name');
pName.textContent = `${product.name}`;

const pPrice = document.querySelector('.price');
pPrice.textContent = `${product.price} OMR`;

const pStock = document.querySelector('.stock');
pStock.textContent = `${product.stock}`;
