// ===============================================================
// **PENTING: ATUR KONFIGURASI DI SINI**
// Ganti tanggal, password, dan nama Anda
// ===============================================================
const BIRTHDAY_DATE = new Date("December 14, 2025 00:00:00").getTime(); // GANTI TANGGAL LAHIR
const CORRECT_PASSWORD = "02agustus2025"; // GANTI DENGAN KODE RAHASIA ANDA
let countdownInterval;

// --- 1. FUNGSI LOGIN DAN COUNTDOWN ---

function checkPassword() {
  const input = document.getElementById("password-input").value;
  const errorMessage = document.getElementById("error-message");

  if (input === CORRECT_PASSWORD) {
    // Sembunyikan input dan tombol, tampilkan countdown
    document.getElementById("password-input").classList.add("hidden");
    document.querySelector("#loading-screen button").classList.add("hidden");
    errorMessage.textContent = "";
    document.getElementById("pre-countdown").classList.remove("hidden");

    startCountdown();
  } else {
    errorMessage.textContent = "Kode rahasia salah. Coba lagi, sayang.";
  }
}

function startCountdown() {
  countdownInterval = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const now = new Date().getTime();
  const distance = BIRTHDAY_DATE - now;

  if (distance < 0) {
    // Waktu selesai
    showMainContent();
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Update tampilan
  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(
    2,
    "0"
  );
  document.getElementById("seconds").textContent = String(seconds).padStart(
    2,
    "0"
  );
}

function showMainContent() {
  // Setelah countdown selesai, TAMPILKAN menu kotak hadiah
  clearInterval(countdownInterval);
  document.getElementById("loading-screen").classList.add("hidden");
  document.getElementById("gift-menu-screen").classList.remove("hidden");
}

// --- 2. FUNGSI NAVIGASI KOTAK HADIAH & KONTEN ---

// Event listener untuk setiap kartu hadiah di menu
document.querySelectorAll(".gift-icon-card").forEach((card) => {
  card.addEventListener("click", function () {
    const targetId = this.getAttribute("data-target");

    // 1. Sembunyikan menu kotak
    document.getElementById("gift-menu-screen").classList.add("hidden");

    // 2. Tampilkan wadah konten utama
    document.getElementById("main-content").classList.remove("hidden");

    // 3. Sembunyikan semua section yang mungkin sedang ditampilkan
    document.querySelectorAll("#main-content section").forEach((section) => {
      section.classList.add("hidden");
    });

    // 4. Tampilkan section yang ditarget
    document.getElementById(targetId).classList.remove("hidden");

    // Logika Khusus: Jika klik Final Gift, langsung buka overlay
    if (targetId === "surprise-section") {
      // Konten kejutan ditampilkan, tombolnya akan memanggil openGift()
    }
  });
});

function viewAllContent() {
  // Sembunyikan menu kotak
  document.getElementById("gift-menu-screen").classList.add("hidden");

  // Tampilkan wadah konten utama
  document.getElementById("main-content").classList.remove("hidden");

  // Tampilkan SEMUA section
  document.querySelectorAll("#main-content section").forEach((section) => {
    section.classList.remove("hidden");
  });

  playMusic();
}

function backToMenu() {
  // Sembunyikan konten utama
  document.getElementById("main-content").classList.add("hidden");

  // Tampilkan menu kotak hadiah
  document.getElementById("gift-menu-screen").classList.remove("hidden");

  // Hentikan musik jika sedang diputar
  const music = document.getElementById("bg-music");
  if (!music.paused) {
    music.pause();
    music.currentTime = 0;
  }
}

// --- 3. FUNGSI MUSIK & KEJUTAN BALON ---

function playMusic() {
  const music = document.getElementById("bg-music");
  const btn = document.getElementById("play-music-btn");

  // Mencoba memutar musik (penting untuk mengatasi batasan browser)
  music
    .play()
    .then(() => {
      btn.textContent = "🎶 Lagu Dimainkan";
      btn.disabled = true;
    })
    .catch((error) => {
      btn.textContent = "Klik untuk Memutar Musik (Browser Blocked)";
    });
}

function openGift() {
  // 1. Tampilkan overlay kejutan
  document.getElementById("surprise-overlay").classList.remove("hidden"); // 2. Buat dan aktifkan animasi balon

  setTimeout(() => {
    createBalloons(30);
  }, 500); // 3. Pertahankan audio latar belakang (Hapus perintah pause/stop) // document.getElementById("bg-music").pause(); // Baris ini dinonaktifkan/dihapus // Opsional: Pastikan musik mulai jika belum dimulai

  playMusic();
}

function closeSurprise() {
  document.getElementById("surprise-overlay").classList.add("hidden");

  // Hapus semua balon (membersihkan animasi)
  const container = document.getElementById("balloon-container");
  container.innerHTML = "";
}

function createBalloons(count) {
  const container = document.getElementById("balloon-container");
  const balloonColors = ["#E1A69E", "#f7a3a3", "#FDF9F3"];

  for (let i = 0; i < count; i++) {
    const balloon = document.createElement("div");
    balloon.className = "balloon";

    // Posisi acak di horizontal
    const randomLeft = Math.floor(Math.random() * 100);
    balloon.style.left = `${randomLeft}vw`;

    // Variasi durasi
    const randomDuration = 8 + Math.random() * 8;
    balloon.style.animationDuration = `${randomDuration}s`;

    // Variasi delay (Negatif agar balon muncul secara bertahap, bukan serentak)
    const randomDelay = Math.random() * 10;
    balloon.style.animationDelay = `-${randomDelay}s`;

    const randomColor =
      balloonColors[Math.floor(Math.random() * balloonColors.length)];
    balloon.style.backgroundColor = randomColor;

    container.appendChild(balloon);
  }
}
// --- INISIALISASI ---
document.addEventListener("DOMContentLoaded", () => {
  // Memungkinkan Enter pada password
  document
    .getElementById("password-input")
    ?.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        checkPassword();
      }
    });

  // Cek apakah sudah melewati tanggal ulang tahun
  if (new Date().getTime() >= BIRTHDAY_DATE) {
    showMainContent(); // Langsung ke menu kotak jika sudah lewat
  }
});
