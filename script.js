
const TANGGAL_JADIAN = "2026-08-28";
const NOMOR_WHATSAPP = "6285869443918";

const welcome = document.getElementById("welcome");
const content = document.getElementById("content");
const openButton = document.getElementById("openButton");
const replayButton = document.getElementById("replayButton");
const dayCounter = document.getElementById("dayCounter");
const messageElement = document.getElementById("changingMessage");
const messageButton = document.getElementById("messageButton");
const giftResult = document.getElementById("giftResult");

const messages = [
  "Semoga hari-harimu selalu dipenuhi kebahagiaan. 💗",
  "Terima kasih sudah menjadi bagian dari cerita yang istimewa. 🌷",
  "Semoga kita selalu bisa saling memahami dan menghargai. 💞",
  "Jangan lupa tersenyum dan tetap semangat menjalani hari. ✨",
  "Semoga setiap langkah kita membawa kebaikan. ❤️",
  "Hal sederhana pun bisa menjadi kenangan yang berharga. 🌸"
];

const gifts = {
  1: "🎁 Hadiah pertama: Semoga kebahagiaan selalu menyertai setiap langkahmu!",
  2: "🎀 Hadiah kedua: Semoga semua harapan baikmu perlahan menjadi kenyataan!",
  3: "💝 Hadiah ketiga: Sebuah doa agar kita selalu menjaga kejujuran dan saling menghargai."
};

let messageIndex = 0;

function hitungHari() {
  const awal = new Date(TANGGAL_JADIAN + "T00:00:00");
  const sekarang = new Date();

  const hariIni = new Date(
    sekarang.getFullYear(),
    sekarang.getMonth(),
    sekarang.getDate()
  );

  const selisih = hariIni.getTime() - awal.getTime();
  const jumlahHari = Math.floor(selisih / 86400000);

  dayCounter.textContent = Math.max(0, jumlahHari);
}

function bukaKejutan() {
  welcome.classList.add("hidden");
  content.classList.remove("hidden");

  hitungHari();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

openButton.addEventListener("click", bukaKejutan);

replayButton.addEventListener("click", () => {
  content.classList.add("hidden");
  welcome.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

messageButton.addEventListener("click", () => {
  messageIndex = (messageIndex + 1) % messages.length;

  messageElement.style.opacity = 0;

  setTimeout(() => {
    messageElement.textContent = messages[messageIndex];
    messageElement.style.opacity = 1;
  }, 200);
});

document.querySelectorAll(".gift").forEach(button => {
  button.addEventListener("click", () => {
    const nomorHadiah = button.dataset.gift;
    giftResult.textContent = gifts[nomorHadiah];

    document.querySelectorAll(".gift").forEach(item => {
      item.style.outline = "none";
    });

    button.style.outline = "3px solid #ff91b2";
  });
});

function buatHati() {
  const hearts = document.getElementById("hearts");
  const heart = document.createElement("span");

  const pilihan = ["❤️", "💗", "💕", "💖", "🌸"];

  heart.className = "floating-heart";
  heart.textContent = pilihan[
    Math.floor(Math.random() * pilihan.length)
  ];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 22) + "px";
  heart.style.animationDuration = (5 + Math.random() * 5) + "s";

  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 11000);
}

setInterval(buatHati, 650);

// Pastikan nomor WhatsApp tetap menggunakan format internasional.
document.querySelectorAll(".whatsapp-button").forEach(link => {
  link.href =
    "https://wa.me/" +
    NOMOR_WHATSAPP +
    "?text=" +
    encodeURIComponent(
      "Assalamualaikum Rohmat, aku sudah membuka kejutanmu 💗"
    );
});

hitungHari();
