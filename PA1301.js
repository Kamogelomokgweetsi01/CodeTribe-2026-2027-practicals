let balance = 1000;

try {
    let withdrawAmount = 1500; // Change this value to test

    if (withdrawAmount > balance) {
        throw new Error("Insufficient funds!");
    }

    balance -= withdrawAmount;
    console.log("Withdrawal successful.");
    console.log("Remaining Balance: R" + balance);

} catch (error) {
    console.log("Transaction Failed: " + error.message);

} finally {
    console.log("Thank you for using the ATM.");
}