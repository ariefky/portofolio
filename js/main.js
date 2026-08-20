/* ============================================================
   i18n sederhana: toggle ID / EN
   Elemen dengan data-i18n="key" → teksnya diambil dari tabel.
   Elemen dengan data-i18n-attr="namaAtribut" → atributnya yang
   di-set (misal alt / aria-label), bukan textContent.
   Pilihan bahasa disimpan di localStorage agar persisten.
   ============================================================ */

var I18N = {
  id: {
    title: "Tentang | [Nama Kamu]",
    nav_label: "Navigasi Situs",
    nav_work: "Karya",
    nav_about: "Tentang",
    nav_contact: "Kontak",
    about_title: "Tentang Saya!",
    photo1_alt: "Foto 1",
    photo2_alt: "Foto 2",
    photo3_alt: "Foto 3",
    bio1_heading: "MEMULAI",
    bio1_text: '[Tulis paragraf pembuka di sini: sejak kapan kamu tertarik di bidang ini, apa yang memicu ketertarikanmu, dan bagaimana perjalanan awalmu. Contoh: "Saya selalu tertarik pada kreativitas dan teknologi, tapi sempat bingung menentukan jalur karier sampai akhirnya menemukan desain UI pada 2021..."]',
    bio2_heading: "MENEMUKAN [BIDANGMU]",
    bio2_text: '[Tulis paragraf kedua di sini: pengalaman, proyek, pendidikan, dan skill yang sudah kamu kuasai. Contoh: "Saya pernah mengerjakan berbagai proyek pribadi dan mengasah kemampuan di bidang logo design, tipografi, desain grafis, pengembangan website, dan lainnya..."]',
    bio3_heading: "MELANGKAH MAJU",
    bio3_text: '[Tulis paragraf penutup di sini: nilai yang kamu pegang, apa yang ingin kamu capai ke depannya, dan ajakan untuk berkolaborasi. Contoh: "Memahami kebutuhan pengguna, menerima masukan, dan terus belajar telah membuat saya lebih percaya diri. Saya tidak sabar untuk belajar, berkolaborasi, dan membuat proyek yang berdampak positif bagi pengguna..."]',
    work_title: "Karyaku",
    work_note: "[Tempat daftar proyek/portofolio. Tambahkan grid kartu proyek di sini.]",
    footer_title: "Mari terhubung!",
    footer_tagline: "Jangan ragu menghubungi saya untuk kolaborasi atau sekadar menyapa!"
  },
  en: {
    title: "About | [Nama Kamu]",
    nav_label: "Site",
    nav_work: "Work",
    nav_about: "About",
    nav_contact: "Contact",
    about_title: "About me!",
    photo1_alt: "Photo 1",
    photo2_alt: "Photo 2",
    photo3_alt: "Photo 3",
    bio1_heading: "GETTING STARTED",
    bio1_text: '[Write your opening paragraph here: when you first became interested in this field, what sparked that interest, and how your journey began. Example: "I\'ve always been drawn to creativity and technology, but I wasn\'t sure which career path to take until I discovered UI design in 2021..."]',
    bio2_heading: "FINDING [YOUR FIELD]",
    bio2_text: '[Write your second paragraph here: experience, projects, education, and the skills you have mastered. Example: "I\'ve worked on various personal projects and sharpened my skills in logo design, typography, graphic design, web development, and more..."]',
    bio3_heading: "MOVING FORWARD",
    bio3_text: '[Write your closing paragraph here: the values you hold, what you want to achieve next, and an invitation to collaborate. Example: "Understanding user needs, accepting feedback, and continuous learning have made me more confident. I can\'t wait to learn, collaborate, and build projects that have a positive impact on users..."]',
    work_title: "My Work",
    work_note: "[Where to list your projects/portfolio. Add a project card grid here.]",
    footer_title: "Let's connect!",
    footer_tagline: "Feel free to get in touch for collaborations or to just say hi!"
  }
};

var STORAGE_KEY = "portofolio-lang";

function setLang(lang) {
  var dict = I18N[lang] || I18N.id;

  // Teks elemen
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var key = el.getAttribute("data-i18n");
    var attrName = el.getAttribute("data-i18n-attr");
    if (attrName) {
      if (dict[key] !== undefined) el.setAttribute(attrName, dict[key]);
    } else {
      if (dict[key] !== undefined) el.textContent = dict[key];
    }
  });

  document.documentElement.lang = lang;

  // State tombol
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    var active = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
}

// Init: pilihan tersimpan, fallback ke bahasa Indonesia
document.addEventListener("DOMContentLoaded", function () {
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  setLang(saved === "en" ? "en" : "id");

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-lang"));
    });
  });
});
