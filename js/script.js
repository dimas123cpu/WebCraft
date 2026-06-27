// Inisialisasi library AOS (Animate on Scroll)
AOS.init({
  once: true, // Animasi hanya berjalan sekali saat di-scroll kebawah
  duration: 800, // Durasi animasi (milidetik)
});

// Efek Ketik (Typed.js) pada Hero Section untuk Menarik Perhatian
var typed = new Typed(".auto-type", {
  strings: ["Keren.", "Profesional.", "Menghasilkan Penjualan."],
  typeSpeed: 70,
  backSpeed: 50,
  loop: true,
});

// Responsive Mobile Menu Toggle (Opsional jika ingin menambahkan fungsionalitas hamburger)
const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");

if (mobileMenu) {
  mobileMenu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    // Tambahkan style .nav-links.active { display: flex; flex-direction: column; ... } di CSS Anda jika diperlukan
  });
}
