// Foydalanuvchidan string turidagi ma'lumot so'rash
let ism = prompt("String typedagi ma'lumot kiriting");

// Kiritilgan qiymatni konsolga chiqarish
console.log("Foydalanuvchi kiritgan ism: " + ism);

// Alert orqali ham ko‘rsatish mumkin
alert("Siz kiritdingiz: " + ism);

// main.js

let userInput = prompt("Number typedagi malumot kiriting");

// Foydalanuvchi kiritgan qiymatni tekshirish
if (userInput !== null) {
    alert("Siz kiritgan qiymat: " + userInput);
} else {
    alert("Bekor qilindi!");
}

// main.js

// Foydalanuvchidan boolean qiymat kiritishni so'rash
let input = prompt("boolean typedagi malumot kriting (true yoki false)");

// String qiymatni boolean tipga aylantirish
let boolValue;

if (input.toLowerCase() === "true") {
    boolValue = true;
} else if (input.toLowerCase() === "false") {
    boolValue = false;
} else {
    alert("Faqat 'true' yoki 'false' yozing!");
}

// Natijani ko'rsatish
if (typeof boolValue === "boolean") {
    alert("Siz kiritgan qiymat: " + boolValue);
    console.log("Foydalanuvchi qiymati:", boolValue);
}
