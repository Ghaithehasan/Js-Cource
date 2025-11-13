// ============================================
// الدرس 1: أساسيات JavaScript
// ============================================

console.log("=== الدرس 1: أساسيات JavaScript ===\n");

// 1. التعليقات (Comments)
// التعليقات تستخدم لشرح الكود
/* هذا تعليق متعدد الأسطر */

// 2. طباعة النصوص
console.log("مرحباً بك في JavaScript!");
console.log("هذا نص عادي");
console.log("يمكن طباعة الأرقام:", 42);
console.log("يمكن طباعة عدة أشياء:", "نص", 100, true);

// 3. أنواع البيانات الأساسية
console.log("\n--- أنواع البيانات ---");

// النصوص (Strings)
let text = "هذا نص";
console.log("نص:", text);

// الأرقام (Numbers)
let number = 42;
let decimal = 3.14;
console.log("رقم صحيح:", number);
console.log("رقم عشري:", decimal);

// القيم المنطقية (Booleans)
let isTrue = true;
let isFalse = false;
console.log("صحيح:", isTrue);
console.log("خطأ:", isFalse);

// القيمة الفارغة (null)
let empty = null;
console.log("فارغ:", empty);

// غير معرف (undefined)
let notDefined;
console.log("غير معرف:", notDefined);

// 4. العمليات الحسابية
console.log("\n--- العمليات الحسابية ---");
console.log("10 + 5 =", 10 + 5);
console.log("10 - 5 =", 10 - 5);
console.log("10 * 5 =", 10 * 5);
console.log("10 / 5 =", 10 / 5);
console.log("10 % 3 =", 10 % 3); // باقي القسمة

// 5. عمليات النصوص
console.log("\n--- عمليات النصوص ---");
let firstName = "علي";
let lastName = "أحمد";
let fullName = firstName + " " + lastName;
console.log("الاسم الكامل:", fullName);
console.log("طول النص:", fullName.length);

// 6. استخدام Template Literals (النصوص القالبية)
console.log("\n--- Template Literals ---");
let name = "علي";
let age = 25;
let message = `اسمي ${name} وعمري ${age} سنة`;
console.log(message);

console.log("\n✅ انتهى الدرس الأول!");

