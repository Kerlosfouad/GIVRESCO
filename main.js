document.addEventListener("DOMContentLoaded", function () {




    // ==========================================================
    // 1. القائمة الجانبية (Toggle Menu)
    // ==========================================================
    let toggle = document.querySelector(".toggle");
    let nav = document.querySelector(".menu");
    let close = document.querySelector(".toggle-close");

    // نتحقق من وجود جميع العناصر قبل ربط الأحداث لمنع أخطاء TypeError.
    // (حتى لو كانت موجودة ولكن الكود توقف في الأخطاء السابقة)
    if (toggle && nav && close) {
        toggle.addEventListener("click", function (e) {
            e.preventDefault();
            nav.classList.add("active");
        });

        close.addEventListener("click", function (e) {
            e.preventDefault();
            nav.classList.remove("active");
        });
    }
    // ==========================================================
    // 2. تصفية المنتجات (Filter) - يعمل فقط في صفحة products.html
    // ==========================================================
    let switcherlis = document.querySelectorAll(".filter-list li");

    // نتحقق من وجود قائمة التصفية (للتشغيل في صفحة المنتجات فقط).
    if (switcherlis.length > 0) {
        let images = document.querySelectorAll(".imges > .row > .col");

        switcherlis.forEach((li) => {
            li.addEventListener("click", (e) => {

                // منطق نقل كلاس 'active' (يحل المشكلة الأساسية)
                switcherlis.forEach((item) => {
                    item.classList.remove("active");
                });
                e.currentTarget.classList.add("active");

                // تطبيق التصفية
                const selectedCategory = e.currentTarget.dataset.cat;
                images.forEach((imgCol) => {
                    imgCol.style.display = 'none';
                    // إذا كانت الفئة .all أو إذا كانت فئة الصورة مطابقة
                    if (selectedCategory === '.all' || imgCol.classList.contains(selectedCategory.substring(1))) {
                        imgCol.style.display = 'flex';
                    }
                });
            });
        });
    }

});


window.addEventListener("load", function () {
    const loaderWrapper = document.querySelector(".loader-wrapper");
    const content = document.getElementById("content");

    setTimeout(() => {
        loaderWrapper.classList.add("hide"); // يختفي تدريجي
        content.style.display = "block";     // يظهر المحتوى
    }, 2000); // بعد ثانية واحدة
});
// ==========================================================
// 3. navbar schroll
// ==========================================================
let navbar = document.querySelector(".nav");
let navtogel = document.querySelector(".ri-align-right");
let links = document.querySelectorAll(".menu > a");

window.onscroll = function () {
    if (window.scrollY >= 50) {
        if (navbar) {
            navbar.style.background = "#00bb47";
            navbar.style.position = "fixed";
        }
        if (navtogel) {
            navtogel.style.position = "fixed";
            navtogel.style.top = "15px";
        }
        if (links.length > 0) {
            links.forEach(link => {
                link.style.color = "white";
            });
        }
    } 
};
  
 