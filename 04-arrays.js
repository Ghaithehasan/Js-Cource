// ============================================
// الدرس 4: المصفوفات (Arrays)
// ============================================

console.log("=== الدرس 4: المصفوفات ===\n");

// 1. إنشاء مصفوفة
let fruits = ["تفاح", "موز", "برتقال"];
console.log("المصفوفة:", fruits);

// 2. الوصول للعناصر
console.log("العنصر الأول:", fruits[0]);
console.log("العنصر الثاني:", fruits[1]);
console.log("عدد العناصر:", fruits.length);

// 3. إضافة عناصر
fruits.push("عنب"); // إضافة في النهاية
console.log("بعد إضافة عنب:", fruits);

fruits.unshift("فراولة"); // إضافة في البداية
console.log("بعد إضافة فراولة:", fruits);

// 4. حذف عناصر
fruits.pop(); // حذف من النهاية
console.log("بعد حذف آخر عنصر:", fruits);

fruits.shift(); // حذف من البداية
console.log("بعد حذف أول عنصر:", fruits);

// 5. البحث في المصفوفة
console.log("\n--- البحث في المصفوفة ---");
let numbers = [1, 2, 3, 4, 5];
console.log("هل يحتوي على 3؟", numbers.includes(3));
console.log("موقع الرقم 3:", numbers.indexOf(3));

// 6. التكرار على المصفوفة
console.log("\n--- التكرار على المصفوفة ---");
let colors = ["أحمر", "أخضر", "أزرق"];

// for loop
console.log("باستخدام for:");
for (let i = 0; i < colors.length; i++) {
    console.log(`  ${i + 1}. ${colors[i]}`);
}

// forEach
console.log("باستخدام forEach:");
colors.forEach((color, index) => {
    console.log(`  ${index + 1}. ${color}`);
});

// 7. دوال المصفوفات المهمة
console.log("\n--- دوال المصفوفات ---");

// map - تحويل كل عنصر
let numbers2 = [1, 2, 3, 4, 5];
let doubled = numbers2.map(num => num * 2);
console.log("مضاعفة الأرقام:", doubled);

// filter - تصفية العناصر
let ages = [15, 18, 20, 25, 30];
let adults = ages.filter(age => age >= 18);
console.log("البالغون:", adults);

// reduce - تقليل المصفوفة لقيمة واحدة
let numbers3 = [1, 2, 3, 4, 5];
let sum = numbers3.reduce((total, num) => total + num, 0);
console.log("المجموع:", sum);

// find - البحث عن عنصر
let users = [
    {name: "علي", age: 25},
    {name: "محمد", age: 30},
    {name: "فاطمة", age: 22}
];
let user = users.find(u => u.age > 25);
console.log("المستخدم الأكبر من 25:", user);

// 8. دمج المصفوفات
console.log("\n--- دمج المصفوفات ---");
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];
console.log("مدمجة:", merged);

// 9. تقطيع المصفوفة
console.log("\n--- تقطيع المصفوفة ---");
let numbers4 = [1, 2, 3, 4, 5, 6, 7, 8];
let slice1 = numbers4.slice(0, 3); // من 0 إلى 3
let slice2 = numbers4.slice(3); // من 3 إلى النهاية
console.log("الثلاثة الأولى:", slice1);
console.log("الباقي:", slice2);

// 10. أمثلة عملية
console.log("\n--- أمثلة عملية ---");

// حساب المتوسط
let scores = [85, 90, 78, 92, 88];
let average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
console.log("متوسط الدرجات:", average.toFixed(2));

// تصفية الأرقام الزوجية
let allNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = allNumbers.filter(num => num % 2 === 0);
console.log("الأرقام الزوجية:", evenNumbers);

// تحويل أسماء لأحرف كبيرة
let names = ["علي", "محمد", "فاطمة"];
let upperNames = names.map(name => name.toUpperCase());
console.log("أسماء بأحرف كبيرة:", upperNames);

console.log("\n✅ انتهى الدرس الرابع!");

