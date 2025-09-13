// كود JavaScript للتحكم في القائمة والتأثيرات
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const header = document.getElementById("header");
  const backToTopButton = document.getElementById("backToTop");

  // تهيئة مكتبة AOS
  AOS.init({
    duration: 800,
    easing: "ease-in-out",
    once: true, // التأثير يحدث مرة واحدة فقط
    mirror: false,
  });

  // تبديل القائمة على الجوال
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });

  // جعل الهيدر لزجًا عند التمرير
  window.addEventListener("scroll", function () {
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // إظهار أو إخفاء زر العودة للأعلى
    if (window.scrollY > 500) {
      backToTopButton.classList.add("active");
    } else {
      backToTopButton.classList.remove("active");
    }
  });

  // إضافة تأثير سلس للتمرير عند النقر على روابط التنقل
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // إغلاق القائمة على الجوال إذا كانت مفتوحة
        navLinks.classList.remove("active");

        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  // العودة إلى الأعلى عند النقر على الزر
  backToTopButton.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});
