// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;

const isEven = friends % 2 === 0;
const canPay = wallet >= eachShare && bill > 0;

console.log(leftover, eachShare, isEven, canPay);
console.log(Number("ten")); //NaN because "ten" is not a number

