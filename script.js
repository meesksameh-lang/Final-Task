// زر رسالة الترحيب
document.getElementById("welcomeBtn").addEventListener("click", function() {
    document.getElementById("welcomeMsg").textContent = "أهلاً بيك في صفحتي البحثية! نورت الموقع، أتمنى البحث يعجبك ❤️";
});

// زر تغيير لون الخلفية
let colors = ["#f4f6f9", "#e8f8f5", "#fef9e7", "#fdedec", "#eaf2f8"];
let index = 0;
document.getElementById("colorBtn").addEventListener("click", function() {
    index = (index + 1) % colors.length;
    document.body.style.backgroundColor = colors[index];
});

// زر إظهار / إخفاء قسم التحديات
document.getElementById("toggleBtn").addEventListener("click", function() {
    let section = document.getElementById("challenges");
    if (section.style.display === "none") {
        section.style.display = "block";
    } else {
        section.style.display = "none";
    }
});
