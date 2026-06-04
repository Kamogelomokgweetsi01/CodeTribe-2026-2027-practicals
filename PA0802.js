function withdraw(amount) {

    let balance = 1000;
    balance -= amount;
    return balance;
}

console.log(withdraw(500));