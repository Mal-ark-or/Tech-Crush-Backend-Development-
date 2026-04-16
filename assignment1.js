const customerName = "JOSEPH";
const customerAge = 25;
const bookTitle = "Backend Development";
const bookPrice = 1000;
let quantity = 5;
const isStudent = true;

// Use Arithmrtic Operators
let totalPrice = bookPrice * quantity;

// Use Comparison Operators
let isAdult = customerAge >= 18;
let buyingManyBooks = quantity > 3;
let isBookFiiveThousand = bookPrice === 5000;

// Non - Primitive
let customerOrder = {
  customerName: "",
  bookTitle: "",
  quantity: "",
  totalPrice: ""
};

//OutputSS
console.log(customerName);
console.log(totalPrice);
console.log(isAdult);
console.log(buyingManyBooks);
console.log(isBookFiiveThousand);
// customElements.log(customerOrder);
