class BankAccount {
    constructor(owner,balance=0) {
        this.owner=owner;
        this.balance=balance;
        this.history=[];
    }
    deposit(amount) {
        this.balance +=amount;
        this.history.push(`+${amount}so'm`);
    }
    withdraw(amount) {
        if(amount>this.balance) {
            console.log("Hisobda mablag' yetarli emas! ");
            return;
        }
        this.balance -=amount;
        this.history.push(`-${amount}so'm`);
    }
    showBalance() {
        console.log(`${this.owner}balansi:${this.balance}so'm`);
    }
    showHistory() {
        console.log("Tranzaksiyalar:");
        this.history.forEach(item => console.log (item));
    }
}
const user1=new BankAccount("Azizbek",100000);
user1.deposit(50000);
user1.withdraw(20000);

user1.showBalance();
user1.showHistory();