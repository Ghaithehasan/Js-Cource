// ============================================
// الدرس 2: المتغيرات (Variables)
// ============================================

console.log("=== الدرس 2: المتغيرات ===\n");

// 1. var (الطريقة القديمة - لا يُنصح بها)
var oldWay = "طريقة قديمة";
console.log("var:", oldWay);

// 2. let (للمتغيرات القابلة للتغيير)
let changeable = "يمكن تغييرها";
console.log("قبل التغيير:", changeable);
changeable = "تم التغيير!";
console.log("بعد التغيير:", changeable);

// 3. const (للمتغيرات الثابتة)
const constant = "لا يمكن تغييرها";
console.log("const:", constant);
// constant = "محاولة تغيير"; // ❌ هذا سيعطي خطأ!

// 4. إعلان متغيرات متعددة
let x = 1, y = 2, z = 3;
console.log("متغيرات متعددة:", x, y, z);

// 5. إعادة الإعلان
let a = 10;
console.log("a الأولى:", a);
a = 20; // ✅ يمكن تغيير القيمة
console.log("a بعد التغيير:", a);

// 6. Scope (النطاق)
console.log("\n--- النطاق (Scope) ---");
let globalVar = "متغير عام";

function testScope() {
    let localVar = "متغير محلي";
    console.log("داخل الدالة - متغير عام:", globalVar);
    console.log("داخل الدالة - متغير محلي:", localVar);
}

testScope();
console.log("خارج الدالة - متغير عام:", globalVar);
// console.log(localVar); // ❌ خطأ! localVar غير موجود هنا

// 7. Hoisting (الرفع)
console.log("\n--- Hoisting ---");
console.log("قبل الإعلان:", hoistedVar); // undefined (وليس خطأ!)
var hoistedVar = "تم الرفع";
console.log("بعد الإعلان:", hoistedVar);

// 8. أمثلة عملية
console.log("\n--- أمثلة عملية ---");
const PI = 3.14159;
let radius = 5;
let area = PI * radius * radius;
console.log(`مساحة الدائرة بنصف قطر ${radius} = ${area.toFixed(2)}`);

let userName = "علي";
let userAge = 25;
let userInfo = `المستخدم: ${userName}, العمر: ${userAge}`;
console.log(userInfo);

console.log("\n✅ انتهى الدرس الثاني!");

