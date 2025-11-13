// ============================================
// الدرس 6: التحكم في التدفق (Control Flow)
// ============================================

console.log("=== الدرس 6: التحكم في التدفق ===\n");

// 1. if / else
console.log("--- if / else ---");
let age = 20;
if (age >= 18) {
    console.log("أنت بالغ");
} else {
    console.log("أنت قاصر");
}

// 2. if / else if / else
console.log("\n--- if / else if / else ---");
let score = 85;
if (score >= 90) {
    console.log("ممتاز");
} else if (score >= 80) {
    console.log("جيد جداً");
} else if (score >= 70) {
    console.log("جيد");
} else {
    console.log("يحتاج تحسين");
}

// 3. Ternary Operator (العامل الثلاثي)
console.log("\n--- Ternary Operator ---");
let isAdult = age >= 18 ? "بالغ" : "قاصر";
console.log(isAdult);

let message = score >= 80 ? "نجحت" : "رسبت";
console.log(message);

// 4. Switch Statement
console.log("\n--- Switch Statement ---");
let day = 3;
let dayName;
switch (day) {
    case 1:
        dayName = "السبت";
        break;
    case 2:
        dayName = "الأحد";
        break;
    case 3:
        dayName = "الاثنين";
        break;
    case 4:
        dayName = "الثلاثاء";
        break;
    case 5:
        dayName = "الأربعاء";
        break;
    case 6:
        dayName = "الخميس";
        break;
    case 7:
        dayName = "الجمعة";
        break;
    default:
        dayName = "يوم غير صحيح";
}
console.log("اليوم:", dayName);

// 5. For Loop
console.log("\n--- For Loop ---");
console.log("الأرقام من 1 إلى 5:");
for (let i = 1; i <= 5; i++) {
    console.log(`  ${i}`);
}

// 6. While Loop
console.log("\n--- While Loop ---");
let count = 1;
console.log("العد حتى 3:");
while (count <= 3) {
    console.log(`  ${count}`);
    count++;
}

// 7. Do While Loop
console.log("\n--- Do While Loop ---");
let num = 1;
console.log("العد حتى 3:");
do {
    console.log(`  ${num}`);
    num++;
} while (num <= 3);

// 8. For...in Loop (للكائنات)
console.log("\n--- For...in Loop ---");
let person = {name: "علي", age: 25, city: "الرياض"};
for (let key in person) {
    console.log(`  ${key}: ${person[key]}`);
}

// 9. For...of Loop (للمصفوفات)
console.log("\n--- For...of Loop ---");
let fruits = ["تفاح", "موز", "برتقال"];
for (let fruit of fruits) {
    console.log(`  ${fruit}`);
}

// 10. Break و Continue
console.log("\n--- Break و Continue ---");
console.log("الأرقام الزوجية من 1 إلى 10:");
for (let i = 1; i <= 10; i++) {
    if (i % 2 !== 0) {
        continue; // تخطي الأرقام الفردية
    }
    if (i > 8) {
        break; // إيقاف عند 8
    }
    console.log(`  ${i}`);
}

// 11. أمثلة عملية
console.log("\n--- أمثلة عملية ---");

// التحقق من الرقم الزوجي
function isEven(num) {
    return num % 2 === 0 ? "زوجي" : "فردي";
}
console.log("5 هو:", isEven(5));
console.log("6 هو:", isEven(6));

// حساب العامل (Factorial)
function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log("5! =", factorial(5));

// البحث عن أكبر رقم
let numbers = [3, 7, 2, 9, 1, 5];
let max = numbers[0];
for (let num of numbers) {
    if (num > max) {
        max = num;
    }
}
console.log("أكبر رقم:", max);

// حساب مجموع الأرقام
let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum += i;
}
console.log("مجموع الأرقام من 1 إلى 10:", sum);

console.log("\n✅ انتهى الدرس السادس!");

