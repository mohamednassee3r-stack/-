// 1. مسكنا كل العناصر من HTML
let numElement = document.getElementById("number");
let dhikrElement = document.getElementById("dhikrText"); // عنصر الذكر الجديد
let addBtn = document.getElementById("addBtn");
let changeDhikrBtn = document.getElementById("changeDhikrBtn"); // زرار التغيير الجديد
let resetBtn = document.getElementById("resetBtn");

// 2. المتغيرات اللي هنحفظ فيها الأرقام
let count = 0;
let dhikrIndex = 0; // ده متغير بيفتكر إحنا في أي ذكر بالظبط (بيبدأ من صفر)
let maxCount = 3;
// 3. قائمة الأذكار (تقدر تزود أو تنقص منها زي ما تحب)
const athkar = [
    "سبحان الله",
    "الحمد لله",
    "لا إله إلا الله",
    "الله أكبر",
    "اللهم صلِّ وسلم وبارك على نبينا محمد",
    "لا حول ولا قوة إلا بالله",
    "أستغفر الله العظيم وأتوب إليه"
];

// 1. الدالة المجمعة لتغيير الذكر (عشان متكتبش كود كتير)
function moveToNextDhikr() {
    dhikrIndex++; 
    
    if (dhikrIndex >= athkar.length) {
        dhikrIndex = 0; 
    }
    
    dhikrElement.innerText = athkar[dhikrIndex];
    count = 0; // تصفير العداد من جوه الدالة
}

// 2. ده اللي كان في السطر 24 (زرار سبّح بالتغيير التلقائي)
addBtn.onclick = function() {
    count++; // نزود العداد بواحد
    numElement.innerText = count; // نعرض الرقم على الشاشة

    // لو العداد وصل لـ 3 (أو الرقم اللي حددناه)
    if (count >= maxCount) {
        // نستنى نص ثانية (500 ملي ثانية) عشان تشوف رقم 3، وبعدين نغير
        setTimeout(function() {
            moveToNextDhikr(); // نغير الذكر
            numElement.innerText = count; // نعرض الصفر على الشاشة
        }, 500); 
    }
};

// 3. زرار تغيير الذكر (بقى سطرين بس بفضل الدالة المجمعة)
changeDhikrBtn.onclick = function() {
    moveToNextDhikr();
    numElement.innerText = count; 
};

// 4. زرار تصفير العداد
resetBtn.onclick = function() {
    count = 0;
    numElement.innerText = count;
};