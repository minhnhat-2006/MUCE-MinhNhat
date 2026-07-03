// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

document.addEventListener("DOMContentLoaded", function () {
    // 1. Module xử lý hiệu ứng dính thanh điều hướng (Sticky Header) khi cuộn
    const header = document.getElementById("header");
    const mainNav = document.querySelector(".main-nav-hust");

    if (header && mainNav) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 120) {
                mainNav.classList.add("fixed-top", "shadow");
                // Thêm padding cho body để bù đắp khoảng trống khi navbar chuyển sang fixed
                document.body.style.paddingTop = mainNav.offsetHeight + "px";
            } else {
                mainNav.classList.remove("fixed-top", "shadow");
                document.body.style.paddingTop = "0";
            }
        });
    }

    // 2. Module tự động kích hoạt trạng thái (.active) cho các thẻ Menu dựa trên URL thực tế
    const currentPath = window.location.pathname.toLowerCase();
    const navLinks = document.querySelectorAll(".main-nav-hust .nav-link, .main-nav-hust .dropdown-item");

    navLinks.forEach(link => {
        const linkPath = link.getAttribute("href") || link.getAttribute("asp-page");

        if (linkPath && currentPath.includes(linkPath.toLowerCase()) && linkPath !== "/") {
            link.classList.add("active");

            // Nếu là menu cấp hai (dropdown-item), kích hoạt luôn trạng thái cho menu mẹ ngoài cùng
            const parentDropdown = link.closest(".dropdown");
            if (parentDropdown) {
                const parentLink = parentDropdown.querySelector(".dropdown-toggle");
                if (parentLink) parentLink.classList.add("active", "text-primary");
            }
        } else if (linkPath === "/" && currentPath === "/") {
            // Trường hợp đặc biệt dành riêng cho Trang chủ
            if (link.textContent.trim() === "TRANG CHỦ") {
                link.classList.add("active");
            }
        }
    });

    // 3. Xử lý đóng mượt thanh Menu di động khi người dùng nhấp ra ngoài vùng chọn
    const navbarCollapse = document.getElementById("mainNav");
    const navbarToggler = document.querySelector(".navbar-toggler");

    if (navbarCollapse && navbarToggler) {
        document.addEventListener("click", function (event) {
            const isClickInside = navbarCollapse.contains(event.target) || navbarToggler.contains(event.target);

            // Nếu menu đang mở và người dùng click ra ngoài, tự động thu nhỏ lại
            if (!isClickInside && navbarCollapse.classList.contains("show")) {
                navbarToggler.click();
            }
        });
    }
});