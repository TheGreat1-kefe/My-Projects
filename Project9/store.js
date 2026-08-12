// function declaration
function calculateTotal(price1, price2){
    return price1 + price2
};

// function expression
const applyDiscount = function(total){
    return total * 0.9
};

// Arrow Function
const displayResult = (amount) =>{
    console.log("Final Price "+amount);
}

// Function calling another function
function checkout(price1, price2){
    let total = calculateTotal(price1, price2);
    let discount = applyDiscount(total);
    displayResult(discount);
}

checkout(5000, 7000)