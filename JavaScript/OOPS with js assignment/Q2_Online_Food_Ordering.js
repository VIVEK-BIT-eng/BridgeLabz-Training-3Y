// Q2. Online Food Ordering (map + reduce + Error Handling)

const menu = [
    { name: "Pizza", price: 250 },
    { name: "Burger", price: 120 },
    { name: "Pasta", price: 180 },
    { name: "Sandwich", price: 100 }
];

function calculateBill(orderItems) {
    // Find each ordered item's price. Throw an error for an invalid item.
    const priceList = orderItems.map(itemName => {
        const item = menu.find(item => item.name.toLowerCase() === itemName.toLowerCase());

        if (!item) {
            throw new Error(`"${itemName}" is not available on the menu.`);
        }

        return item.price;
    });

    // Add all prices to calculate the bill.
    return priceList.reduce((total, price) => total + price, 0);
}

// Valid order
try {
    const total = calculateBill(["Pizza", "Burger", "Pasta"]);
    console.log(`Your total bill is Rs. ${total}`);
} catch (error) {
    console.log(`Unable to place order: ${error.message}`);
}

// Invalid order example
try {
    const total = calculateBill(["Pizza", "Sushi"]);
    console.log(`Your total bill is Rs. ${total}`);
} catch (error) {
    console.log(`Unable to place order: ${error.message}`);
}
