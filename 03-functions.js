// ============================================
// الدرس 3: الدوال (Functions)
// ============================================

console.log("=== الدرس 3: الدوال ===\n");

// 1. الدوال العادية (Function Declaration)
function greet(name) {
    return `أهلاً ${name}!`;
}
console.log("دالة عادية:", greet("علي"));

// 2. الدوال بدون معاملات
function sayHello() {
    return "مرحباً!";
}
console.log("دالة بدون معاملات:", sayHello());

// 3. الدوال مع معاملات متعددة
function add(a, b) {
    return a + b;
}
console.log("جمع:", add(5, 3));

// 4. الدوال مع معاملات افتراضية
function greetWithDefault(name = "زائر") {
    return `أهلاً ${name}!`;
}
console.log("مع معامل افتراضي:", greetWithDefault());
console.log("مع معامل محدد:", greetWithDefault("علي"));

// 5. الدوال كمتغيرات (Function Expression)
const multiply = function(a, b) {
    return a * b;
};
console.log("ضرب:", multiply(4, 5));

// 6. Arrow Functions (الدوال السهمية)
const subtract = (a, b) => {
    return a - b;
};
console.log("طرح:", subtract(10, 3));

// Arrow Function مختصرة (لعملية واحدة)
const divide = (a, b) => a / b;
console.log("قسمة:", divide(20, 4));

// Arrow Function بدون معاملات
const getTime = () => new Date().toLocaleTimeString();
console.log("الوقت:", getTime());

// 7. الدوال داخل الدوال
function outerFunction() {
    let outerVar = "خارجي";
    
    function innerFunction() {
        let innerVar = "داخلي";
        return `${outerVar} و ${innerVar}`;
    }
    
    return innerFunction();
}
console.log("دالة داخل دالة:", outerFunction());

// 8. الدوال كمعاملات (Callbacks)
function processNumber(num, operation) {
    return operation(num);
}

const double = (x) => x * 2;
const square = (x) => x * x;

console.log("مضاعفة:", processNumber(5, double));
console.log("تربيع:", processNumber(5, square));

// 9. أمثلة عملية
console.log("\n--- أمثلة عملية ---");

// حساب المسافة
function calculateDistance(x1, y1, x2, y2) {
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}
console.log("المسافة:", calculateDistance(0, 0, 3, 4).toFixed(2));

// تحويل درجة الحرارة
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}
console.log("25 درجة مئوية =", celsiusToFahrenheit(25), "فهرنهايت");

// حساب العمر
function calculateAge(birthYear) {
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear;
}
console.log("العمر:", calculateAge(2000), "سنة");

console.log("\n✅ انتهى الدرس الثالث!");

