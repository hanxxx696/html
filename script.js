// Ambil elemen dari HTML
const tombol = document.getElementById("tombol");
const judul = document.getElementById("judul");
const pesan = document.getElementById("pesan");

// Tambahkan event saat tombol diklik
tombol.addEventListener("click", function() {
  // Ubah warna background secara acak
  const warna = "#" + Math.floor(Math.random()*16777215).toString(16);
  document.body.style.backgroundColor = warna;

  // Ganti teks judul dan tampilkan pesan
  judul.innerText = "Warna background sudah berubah!";
  pesan.innerText = "Warna sekarang: " + warna;
});

const picker = document.getElementById("picker");
const gantiWarna = document.getElementById("gantiWarna");

gantiWarna.addEventListener("click", function() {
  const warnaBaru = picker.value;
  document.body.style.backgroundColor = warnaBaru;
  pesan.innerText = "Warna dipilih: " + warnaBaru;
});

const form = document.getElementById("kontakform");
const statusPesan = document.getElementById("statusPesan");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = document.getElementById("nama").value;
  const email = document.getElementById("email").value;
  const pesan = document.getElementById("pesanInput").value;

  if (nama && email && pesan) {
    tampilkanPesan(`Terima kasih ${nama}, pesan kamu sudah terkirim!`, "green");
    form.reset();
  } else {
    tampilkanPesan("Harap isi semua kolom!", "red");
  }
});

function tampilkanPesan(teks, warna) {
  statusPesan.textContent = teks;
  statusPesan.style.color = warna;
  statusPesan.style.opacity = "0";
  statusPesan.style.transition = "opacity 0.5s ease";

  // munculkan (fade in)
  setTimeout(() => {
    statusPesan.style.opacity = "1";
  }, 100);

  // hilang lagi setelah 3 detik (fade out)
  setTimeout(() => {
    statusPesan.style.opacity = "0";
  }, 3000);
}
