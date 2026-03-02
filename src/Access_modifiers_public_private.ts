class BankAccount {
    public owner: string; //It can be accessed outside the class.

    private balance = 0; // It cannot be accessed  outside the class.

    #otp = 123456; // IT is a private

    constructor(owner: string) {
        this.owner = owner;
    }
    //In class  function are methods and have this syntax
    //Function goes into prototype of an object.
    deposit(amt: number) {
        if (amt <= 0) throw new Error("amount must be positive");
        this.balance += amt;
    }

    getbalance() {
        return this.balance;
    }

    verifyotp(code: number) {
        return this.#otp === code;
    }
}

const acc = new BankAccount("jhui");
acc.deposit(5000);
console.log(acc.getbalance());

// acc.balance;
// acc.#otp;