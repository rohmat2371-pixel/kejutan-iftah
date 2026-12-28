// ================= PENGATURAN ROHMAT =================
// Ganti nomor di bawah dengan nomor WhatsApp Rohmat.
// Gunakan kode negara tanpa tanda +, spasi, atau angka 0 di depan.
// Contoh Indonesia: 6281234567890
const NOMOR_WA_ROHMAT = "628xxxxxxxxxx";
// ======================================================

const $ = (selector) => document.querySelector(selector);
const gate = $("#gate");
const surprise = $("#surprise");
const dateInput = $("#anniversary");
const messages = [
  "Iftah, semoga kamu selalu punya alasan untuk tersenyum, bahkan di hari yang terasa melelahkan. 🌷",
  "Hal sederhana bisa terasa istimewa ketika dijalani dengan hati yang tulus. Terima kasih sudah hadir dalam cerita ini. 💗",
  "Jangan lupa bangga pada dirimu sendiri. Kamu sudah berusaha sejauh ini, dan itu berarti. ✨",
  "Semoga langkahmu selalu dimudahkan, harimu dipenuhi kebaikan, dan impianmu satu per satu menemukan jalannya. 🌙",
  "Kalau hari ini belum sempurna, tidak apa-apa. Semoga besok membawa kabar baik dan senyum yang lebih lebar. 🌸",
  "Satu pesan kecil dari Rohmat: tetap jadi Iftah yang ceria, baik hati, dan terus bertumbuh. 💞",
  "Terima kasih untuk setiap cerita, tawa, dan momen sederhana yang layak dikenang. 🫶"
];
const gifts = [
  "Hadiah pertama: satu doa baik, semoga Iftah selalu diberi kesehatan dan kebahagiaan. 🎀",
  "Hadiah kedua: satu pengingat, kamu berharga dan pantas mendapatkan hal-hal baik. 🎁",
  "Hadiah ketiga: satu janji kecil dari halaman ini—akan selalu ada pesan baik untuk dibaca ulang. 💝"
];
let messageIndex = 0;

function showToast(text) {
  const toast = $("#toast");
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function formatDate(date) {
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

$("#openBtn").addEventListener("click", () => {
  const value = dateInput.value;
  if (!value) {
    showToast("Masukkan tanggal jadian kalian dulu, ya 💗");
    dateInput.focus();
    return;
  }
  const start = new Date(value + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (Number.isNaN(start.getTime()) || start > today) {
    showToast("Periksa lagi tanggalnya, ya. 🌷");
    return;
  }
  const days = Math.floor((today - start) / 86400000);
  $("#sinceDate").textContent = formatDate(start);
  $("#daysCount").textContent = `${days.toLocaleString("id-ID")} hari penuh cerita`;
  gate.classList.add("hidden");
  surprise.classList.remove("hidden");
  createHearts(22);
  showToast("Kejutannya terbuka! Semoga Iftah tersenyum 💞");
});

$("#nextMessage").addEventListener("click", () => {
  messageIndex = (messageIndex + 1) % messages.length;
  $("#randomMessage").textContent = messages[messageIndex];
  createHearts(5);
});

document.querySelectorAll(".gift").forEach((button) => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.gift);
    $("#giftResult").textContent = gifts[index];
    button.textContent = "💖";
    button.disabled = true;
  });
});

$("#replay").addEventListener("click", () => {
  surprise.classList.add("hidden");
  gate.classList.remove("hidden");
  dateInput.value = "";
  document.querySelectorAll(".gift").forEach((button, i) => {
    button.disabled = false;
    button.textContent = ["🎀", "🎁", "💝"][i];
  });
  $("#giftResult").textContent = "";
});

const waLink = $("#waLink");
if (/^62\d{8,15}$/.test(NOMOR_WA_ROHMAT)) {
  const text = encodeURIComponent("Hai Rohmat! Aku sudah membuka kejutan kecilmu. Terima kasih untuk pesan manisnya 💗");
  waLink.href = `https://wa.me/${NOMOR_WA_ROHMAT}?text=${text}`;
} else {
  waLink.addEventListener("click", (event) => {
    event.preventDefault();
    showToast("Rohmat perlu mengisi nomor WhatsApp di file script.js dulu.");
  });
}

function createHearts(count = 1) {
  const holder = $(".hearts");
  const symbols = ["💗", "💕", "💖", "♡", "💘"];
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 22}px`;
    heart.style.animationDuration = `${5 + Math.random() * 5}s`;
    holder.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}
setInterval(() => createHearts(2), 1300);
