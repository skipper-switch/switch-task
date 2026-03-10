// 1. Student Scores

// A teacher stored the scores of students in an array:

// const scores = [45, 67, 89, 34, 90, 76];

// The teacher wants to add 5 bonus points to every student’s score.

// Write a function that returns a new array containing the updated scores.



const studentScores = [45, 67, 89, 34, 90, 76];

const bonusMark = studentScores.map(score => score + 5)

console.log(bonusMark)



// 2. Grocery Price Adjustment

// A supermarket increased the price of all products by 10% due to inflation.

// const prices = [200, 350, 150, 400];

// Create a function that returns a new array with the increased prices.



const prices = [200, 350, 150, 400];


const newPrice = prices.map(price => Math.round(price * 1.10))


console.log(newPrice)



// 3. Finding Available Books

// A library keeps track of books:

// const books = [
//  { title: "Atomic Habits", available: true },
//  { title: "Deep Work", available: false },
//  { title: "Clean Code", available: true }
// ];

// Return only books that are currently available.



const books = [
 { title: "Atomic Habits", available: true },
 { title: "Deep Work", available: false },
 { title: "Clean Code", available: true }
];


const avaliableBook = books.filter(book => book.available === true)
// const avaliableBook = books.filter(book => book.available)
console.log(avaliableBook)



// 4. Email List Extraction

// A company stores employee details:

// const employees = [
//  { name: "Ada", email: "ada@company.com" },
//  { name: "John", email: "john@company.com" },
//  { name: "Mary", email: "mary@company.com" }
// ];

// Return an array containing only the email addresses.



const employees = [
 { name: "Ada", email: "ada@company.com" },
 { name: "John", email: "john@company.com" },
 { name: "Mary", email: "mary@company.com" }
];


const emailList = employees.map(e => e.email)
console.log(emailList)



// 5. Checking Passing Students

// A school defines a passing score as 50 and above.

// const scores = [72, 48, 90, 35, 60];

// Write a function that checks if at least one student passed the exam.






const scores = [72, 48, 90, 35, 60];



function passScores () {
    return scores.some(score => score >= 50);
}



console.log(passScores())



// 6. Shopping Cart Total

// An online store keeps items in a cart like this:

// const cart = [
//  { item: "Laptop", price: 500000, quantity: 1 },
//  { item: "Mouse", price: 15000, quantity: 2 },
//  { item: "Keyboard", price: 30000, quantity: 1 }
// ];

// Write a function that calculates the total cost of all items in the cart.


const cart = [
 { item: "Laptop", price: 500000, quantity: 1 },
 { item: "Mouse", price: 15000, quantity: 2 },
 { item: "Keyboard", price: 30000, quantity: 1 }
];

// const cartOutput = cart.reduce((a, b) => a + b.price, 0)
const cartOutput = cart.reduce((total, item) => {
  return total + item.price * item.quantity;
}, 0);

console.log(cartOutput);

// 7. Top Performing Students

// A university wants to reward students who scored 80 and above.

// const students = [
//  { name: "Chioma", score: 92 },
//  { name: "Emeka", score: 75 },
//  { name: "Tunde", score: 88 },
//  { name: "Fatima", score: 65 }
// ];

// Return only the names of students who qualify for the reward.

const students = [
  { name: "Chioma", score: 92 },
  { name: "Emeka", score: 75 },
  { name: "Tunde", score: 88 },
  { name: "Fatima", score: 65 },
];

const topStudent = students
                   .filter(student => student.score >= 80)
                   .map(student => student.name)
console.log(topStudent)





// 8. Online Order Processing

// A delivery company tracks orders like this:

// const orders = [
//  { id: 1, status: "delivered" },
//  { id: 2, status: "pending" },
//  { id: 3, status: "delivered" },
//  { id: 4, status: "cancelled" }
// ];

// Determine how many orders were successfully delivered.






const orders = [
 { id: 1, status: "delivered" },
 { id: 2, status: "pending" },
 { id: 3, status: "delivered" },
 { id: 4, status: "cancelled" }
];




const deliverCount = orders.reduce((count, order) => {
    return order.status === "delivered" ? count + 1 : count ;
}, 0)



console.log(deliverCount)





// 9. Social Media Likes Analysis

// A social media platform records the number of likes on posts:

// const likes = [120, 560, 45, 300, 980, 150];

// Calculate the total number of likes across all posts.




const likes = [120, 560, 45, 300, 980, 150];





const totalCount = likes.reduce((a, b) => a+ b, 0)


console.log(totalCount);


// 10. Detecting Suspicious Transactions

// A bank wants to detect transactions above ₦500,000.

// const transactions = [
//  { id: 1, amount: 120000 },
//  { id: 2, amount: 750000 },
//  { id: 3, amount: 430000 },
//  { id: 4, amount: 910000 }
// ];

// Return all suspicious transactions.



const transactions = [
 { id: 1, amount: 120000 },
 { id: 2, amount: 750000 },
 { id: 3, amount: 430000 },
 { id: 4, amount: 910000 }
];





const suspTransactions = transactions.filter(transaction => transaction.amount >= 500000)
console.log(suspTransactions)















