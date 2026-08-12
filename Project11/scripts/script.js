
const account = (function(){
    let balance = 0;
    return {
        add: function(amount) {
            balance += amount;
        },
        getBalance: function() {
            return balance;
        }
    };
})();

function processTransaction(amount, callback){
    console.log("Processing transaction of $" + amount);
    callback (amount);
};

function createAdder(multiplier){
    return function(number){
        return number * multiplier;
    };
}
const double = createAdder(2);
// used callback to prevent unnecessary re-renders in React components
function addMoney(amount){
    processTransaction(amount, function(amt){
        const finalAmount = double(amt);
        account.add(finalAmount);
    });
}

function showBalance(){
    const get = account.getBalance.bind(account);
    console.log("Current balance: $" + get());
}