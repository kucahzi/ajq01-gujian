/* ajq06.js — 页面交互：导航高亮、滚动显现、回到顶部、表单提示、画廊灯箱 */
(function () {
  "use strict";

  // 当前页面导航高亮
  var links = document.querySelectorAll(".nav-links a");
  var current = location.pathname.split("/").pop() || "index.html";
  links.forEach(function (a) {
    var href = a.getAttribute("href").split("/").pop();
    if (href === current || (current === "index.html" && href === "ajq01.html")) {
      a.classList.add("active");
    }
  });

  // 滚动显现
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  // 回到顶部
  var topBtn = document.getElementById("ajqTopBtn");
  if (topBtn) {
    window.addEventListener("scroll", function () {
      topBtn.classList.toggle("show", window.scrollY > 400);
    });
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 留言表单本地提示（不提交到服务器）
  var form = document.getElementById("ajqMessageForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("input[name='visitor']").value.trim();
      var tip = document.getElementById("ajqFormTip");
      if (!name) {
        tip.textContent = "请先填写您的称呼。";
        return;
      }
      tip.textContent = "感谢 " + name + " 的留言！本站为静态演示页面，留言不会上传服务器。";
      form.reset();
    });
  }

  // 画廊灯箱
  var galleryImages = document.querySelectorAll(".gallery img");
  if (galleryImages.length) {
    var lightbox = document.createElement("div");
    lightbox.style.cssText =
      "position:fixed;inset:0;background:rgba(20,15,12,.88);display:none;" +
      "align-items:center;justify-content:center;z-index:999;cursor:zoom-out;padding:24px;";
    var big = document.createElement("img");
    big.style.cssText = "max-width:92vw;max-height:86vh;border:6px solid #f5f0e4;box-shadow:0 20px 60px #000;";
    lightbox.appendChild(big);
    document.body.appendChild(lightbox);

    galleryImages.forEach(function (img) {
      img.style.cursor = "zoom-in";
      img.addEventListener("click", function () {
        big.src = img.src;
        lightbox.style.display = "flex";
      });
    });
    lightbox.addEventListener("click", function () { lightbox.style.display = "none"; });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") lightbox.style.display = "none";
    });
  }
})();
