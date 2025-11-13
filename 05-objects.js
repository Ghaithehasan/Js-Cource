// ============================================
// الدرس 5: الكائنات (Objects)
// ============================================

console.log("=== الدرس 5: الكائنات ===\n");

// 1. إنشاء كائن
let person = {
    name: "علي",
    age: 25,
    city: "الرياض",
    isStudent: true
};
console.log("الكائن:", person);

// 2. الوصول للخصائص
console.log("الاسم:", person.name);
console.log("العمر:", person["age"]); // طريقة أخرى
console.log("المدينة:", person.city);

// 3. إضافة خصائص جديدة
person.email = "ali@example.com";
person["phone"] = "0501234567";
console.log("بعد إضافة خصائص:", person);

// 4. تعديل الخصائص
person.age = 26;
console.log("بعد تعديل العمر:", person.age);

// 5. حذف الخصائص
delete person.isStudent;
console.log("بعد حذف isStudent:", person);

// 6. الدوال داخل الكائنات (Methods)
let calculator = {
    add: function(a, b) {
        return a + b;
    },
    subtract(a, b) { // طريقة مختصرة
        return a - b;
    },
    multiply: (a, b) => a * b // Arrow function
};
console.log("\n--- الآلة الحاسبة ---");
console.log("جمع:", calculator.add(10, 5));
console.log("طرح:", calculator.subtract(10, 5));
console.log("ضرب:", calculator.multiply(10, 5));

// 7. this في الكائنات
let user = {
    name: "علي",
    greet: function() {
        return `مرحباً، أنا ${this.name}`;
    }
};
console.log("\n--- استخدام this ---");
console.log(user.greet());

// 8. كائنات متداخلة
let company = {
    name: "شركة التقنية",
    address: {
        street: "شارع الملك فهد",
        city: "الرياض",
        zipCode: "12345"
    },
    employees: [
        {name: "علي", position: "مطور"},
        {name: "محمد", position: "مصمم"}
    ]
};
console.log("\n--- كائنات متداخلة ---");
console.log("اسم الشركة:", company.name);
console.log("المدينة:", company.address.city);
console.log("الموظف الأول:", company.employees[0].name);

// 9. التكرار على خصائص الكائن
console.log("\n--- التكرار على الخصائص ---");
for (let key in person) {
    console.log(`${key}: ${person[key]}`);
}

// Object.keys, Object.values, Object.entries
console.log("المفاتيح:", Object.keys(person));
console.log("القيم:", Object.values(person));
console.log("المدخلات:", Object.entries(person));

// 10. دمج الكائنات
console.log("\n--- دمج الكائنات ---");
let obj1 = {a: 1, b: 2};
let obj2 = {c: 3, d: 4};
let merged = {...obj1, ...obj2};
console.log("مدمج:", merged);

// 11. أمثلة عملية
console.log("\n--- أمثلة عملية ---");

// كائن المنتج
let product = {
    name: "لابتوب",
    price: 3000,
    discount: 10,
    getFinalPrice: function() {
        return this.price - (this.price * this.discount / 100);
    }
};
console.log("السعر النهائي:", product.getFinalPrice(), "ريال");

// كائن الطالب
let student = {
    name: "علي",
    grades: [85, 90, 78, 92],
    getAverage: function() {
        let sum = this.grades.reduce((a, b) => a + b, 0);
        return sum / this.grades.length;
    },
    getStatus: function() {
        return this.getAverage() >= 80 ? "ممتاز" : "جيد";
    }
};
console.log("متوسط الدرجات:", student.getAverage().toFixed(2));
console.log("الحالة:", student.getStatus());

console.log("\n✅ انتهى الدرس الخامس!");

