// Inisialisasi ikon Lucide
lucide.createIcons();

// Efek animasi AOS
AOS.init({
  duration: 1000,
  once: true
});

// // Absensi form
// document.getElementById("absensiForm").addEventListener("submit", e => {
//   e.preventDefault();
//   const nama = document.getElementById("nama").value;
//   const nim = document.getElementById("nim").value;
//   alert(`Terima kasih ${nama} (NIM: ${nim}), absensi Anda telah tercatat.`);
//   e.target.reset();
// });

// Peminjaman form
document.getElementById("pinjamForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Data peminjaman telah dikirim. Terima kasih!");
  e.target.reset();
});

