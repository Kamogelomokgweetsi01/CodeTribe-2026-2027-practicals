function calculateBankFees(withdrawalAmount) {

    let balance = 10000;

    if (withdrawalAmount < balance) {
        balance -= withdrawalAmount;
        return balance;
        console.log("Withdrawal successful");
    }

    calculateBankFees();
    console.log(calculateBankFees(500));











    /*

    let depositFee = 0.02 * amount;
    let withdrawalFee = 0.015 * amount;
    return withdrawalFee;
    return depositFee; */

}

console.log(calculateBankFees(100));