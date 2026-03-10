const transactions = [{
    id: 1,
    amount: 200
},
{
    id: 2,
    amount: 1500
},

{
    id: 3,
    amount: 5000
}
]



// 1. Return Transaction greater than 100
const result = transactions.filter(transaction => transaction.amount > 1000)
console.log(result)



// 2. Return only the transaction IDs 
const ids = transactions.map(transaction => transaction.id)
console.log(ids)


// 3 Chain Filter and Map 
const transactionsf = [
  { id: 1, amount: 200 },
  { id: 2, amount: 1500 },
  { id: 3, amount: 5000 }
];

const both = transactionsf
  .filter(transaction => transaction.amount > 1000)
  .map(transaction => transaction.id);

console.log(both);




// classwork 2: Shopping Cart Total
// Give the total of all the item price 

const cart = [
    {
        item: "Book",
        price: 15
    },
    {
        item: "Pen",
        price: 5
    },
    {
        item: "Laptop",
        price: 900
    }
]


const totalPrice = cart.reduce((a, b) => a + b.price, 0);
console.log(totalPrice)




// classwork 3: User Search


const users = [
    {
        id: 1,
        name: "Ada"
    },
     {
        id: 2,
        name: "Tunde"
    },
     {
        id: 3,
        name: "Musa"
    },
]


const findUser = users.find( user => user.id === 2)
console.log(findUser.name)
