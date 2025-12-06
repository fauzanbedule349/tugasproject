// Inisialisasi ikon Lucide
lucide.createIcons();

// Efek animasi AOS
AOS.init({
  duration: 1000,
  once: true
});


document.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  if (window.scrollY > 60) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});


// Absensi form
document.getElementById("absensiForm").addEventListener("submit", e => {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const nim = document.getElementById("nim").value;
  alert(`Terima kasih ${nama} (NIM: ${nim}), absensi Anda telah tercatat.`);
  e.target.reset();
});

// Peminjaman form
document.getElementById("pinjamForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Data peminjaman telah dikirim. Terima kasih!");
  e.target.reset();
});


   function scrollCards(px) {
    document.querySelector(".ebook-rack").scrollBy({
      left: px,
      behavior: "smooth"
    });
  }

  /* Opsional tapi sangat membantu:
     Mouse scroll diarahkan ke horizontal agar body tidak bergerak */
  document.querySelector(".ebook-rack").addEventListener("wheel", (e) => {
    e.preventDefault();
    e.currentTarget.scrollLeft += e.deltaY;
  }, { passive: false });