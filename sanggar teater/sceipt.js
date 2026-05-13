/* =========================================================
   SANGGAR TEATER indry — script.js
   =========================================================
   Daftar isi:
   1. Smooth scroll helper
   2. Navbar: efek scroll & hamburger menu
   3. Reveal animation (IntersectionObserver)S
   4. Form: validasi & simulasi submit
   ========================================================= */
 
 
/* ─────────────────────────────────────────────────────────
   1. SMOOTH SCROLL HELPER
   Fungsi scrollTo(id) dipakai oleh tombol-tombol di HTML.
   Melakukan scroll halus ke section yang dimaksud.
   ───────────────────────────────────────────────────────── */
function scrollTo(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;
 
  const navHeight = document.getElementById('navbar').offsetHeight;
  const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
 
  window.scrollTo({ top, behavior: 'smooth' });
}
 
 
/* ─────────────────────────────────────────────────────────
   2. NAVBAR
   ───────────────────────────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
 
// a) Tambah class "scrolled" saat halaman di-scroll ke bawah
//    CSS akan mengecilkan padding navbar saat class ini aktif.
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
 
// b) Toggle menu hamburger (mobile)
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
 
// c) Tutup menu saat salah satu link diklik (UX mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});
 
 
/* ─────────────────────────────────────────────────────────
   3. REVEAL ANIMATION (INTERSECTION OBSERVER)
   Elemen dengan class "reveal" akan fade-in + slide-up
   saat mereka masuk ke viewport saat user scroll.
   ───────────────────────────────────────────────────────── */
 
// Tambahkan class "reveal" secara otomatis ke elemen-elemen
// yang ingin dianimasikan (kita bisa juga taruh langsung di HTML)
const revealTargets = [
  '.about-text',
  '.about-visual',
  '.class-card',
  '.schedule-table',
  '.gallery-item',
  '.reg-info',
  '.reg-form',
];
 
revealTargets.forEach((selector, groupIndex) => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
 
    // Card dalam grid mendapat stagger delay
    if (selector === '.class-card' || selector === '.gallery-item') {
      const delayClass = `reveal-delay-${(i % 6) + 1}`;
      el.classList.add(delayClass);
    }
  });
});
 
// IntersectionObserver: pantau elemen .reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Hentikan observasi setelah terlihat (animasi sekali saja)
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,   // 12% elemen harus terlihat agar trigger
    rootMargin: '0px 0px -40px 0px', // sedikit offset bawah
  }
);
 
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
 
 
/* ─────────────────────────────────────────────────────────
   4. FORM PENDAFTARAN
   - Validasi input sebelum submit
   - Tampilkan pesan sukses
   - Reset form setelah berhasil
   ───────────────────────────────────────────────────────── */
const submitBtn    = document.getElementById('submit-btn');
const formSuccess  = document.getElementById('form-success');
 
// Field yang wajib diisi
const requiredFields = [
  { id: 'nama',       label: 'Nama Lengkap' },
  { id: 'wa',         label: 'Nomor WhatsApp' },
  { id: 'usia',       label: 'Usia' },
  { id: 'kelas',      label: 'Pilih Kelas' },
];
 
submitBtn.addEventListener('click', () => {
  // Reset highlight error sebelumnya
  clearErrors();
 
  // Cek setiap field wajib
  let hasError = false;
 
  requiredFields.forEach(field => {
    const el = document.getElementById(field.id);
    const val = el.value.trim();
 
    if (!val) {
      markError(el, `${field.label} wajib diisi.`);
      hasError = true;
    }
  });
 
  // Validasi khusus: nomor WA harus diawali angka atau +
  const waInput = document.getElementById('wa');
  if (waInput.value && !/^[0-9+]/.test(waInput.value)) {
    markError(waInput, 'Nomor WhatsApp tidak valid.');
    hasError = true;
  }
 
  // Validasi usia: antara 4 – 60 tahun
  const usiaInput = document.getElementById('usia');
  const usia = parseInt(usiaInput.value, 10);
  if (usiaInput.value && (usia < 4 || usia > 60)) {
    markError(usiaInput, 'Usia harus antara 4 – 60 tahun.');
    hasError = true;
  }
 
  if (hasError) return;
 
  // Simulasi pengiriman (loading state)
  submitBtn.textContent = 'Mengirim...';
  submitBtn.disabled = true;
 
  setTimeout(() => {
    // Tampilkan pesan sukses
    formSuccess.style.display = 'block';
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
 
    // Reset tombol
    submitBtn.textContent = 'Kirim Pendaftaran →';
    submitBtn.disabled = false;
 
    // Reset semua input form
    document.querySelectorAll('.reg-form .form-input, .reg-form .form-select')
      .forEach(el => { el.value = ''; });
 
    // Sembunyikan pesan sukses setelah 6 detik
    setTimeout(() => {
      formSuccess.style.display = 'none';
    }, 6000);
 
  }, 1200); // tunda 1.2 detik agar terasa realistis
});
 
 
/* --- Fungsi Helper Form --- */
 
// Tandai field dengan outline merah & tampilkan pesan error
function markError(inputEl, message) {
  const group = inputEl.closest('.form-group');
  if (!group) return;
 
  group.style.borderColor = 'rgba(220, 80, 80, 0.6)';
  group.style.background  = 'rgba(220, 80, 80, 0.04)';
 
  // Buat elemen pesan error jika belum ada
  if (!group.querySelector('.error-msg')) {
    const msg = document.createElement('span');
    msg.className  = 'error-msg';
    msg.textContent = message;
    msg.style.cssText = `
      font-size: 0.7rem;
      color: #E07070;
      margin-top: 0.3rem;
      display: block;
    `;
    group.appendChild(msg);
  }
}
 
// Hapus semua highlight error
function clearErrors() {
  document.querySelectorAll('.form-group').forEach(group => {
    group.style.borderColor = '';
    group.style.background  = '';
    const msg = group.querySelector('.error-msg');
    if (msg) msg.remove();
  });
  formSuccess.style.display = 'none';
}
 
// Hapus error saat user mulai mengetik di field yang error
document.querySelectorAll('.form-input, .form-select').forEach(el => {
  el.addEventListener('input', () => {
    const group = el.closest('.form-group');
    if (!group) return;
    group.style.borderColor = '';
    group.style.background  = '';
    const msg = group.querySelector('.error-msg');
    if (msg) msg.remove();
  });
});