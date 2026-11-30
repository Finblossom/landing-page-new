/**
 * FIN Blossom Portal Configuration
 * ------------------------------------------------------------------
 * Ubah URL subdomain tujuan, teks, atau kontak di sini tanpa perlu
 * menyentuh kode HTML atau logika utama.
 */
window.FINBLOSSOM_CONFIG = {
  brand: {
    name: "Finblossom",
    logoLightUrl: "./assets/finblossom-logo-light.png",
    logoDarkUrl: "./assets/finblossom-logo-dark.png",
    iconUrl: "./assets/finblossom-icon-dark.png",
    whatsappUrl: "https://wa.me/6282150263668?text=Halo%20Finblossom%2C%20saya%20ingin%20konsultasi%20terkait%20produk%20dan%20jasa%20yang%20tersedia.",
    email: "finblossom.studio@gmail.com",
  },

  /**
   * Urutan array menentukan posisi di layar desktop:
   * Index 0 = KIRI   (Produk NFC)
   * Index 1 = TENGAH (Utama: Jasa Website & Aplikasi)
   * Index 2 = KANAN  (Satset Wedding)
   */
  projects: [
    {
      id: "nfc",
      slotNumber: "01",
      position: "left",
      roleBadge: "SMART TAP",
      isPrimary: false,
      title: "NFC & Smart Tap",
      subtitle: "Kartu NFC Google Review & Ekosistem Tap",
      description:
        "Tingkatkan ulasan Google Maps, bagikan profil bisnis, atau hubungkan pelanggan ke menu digital hanya lewat satu tap tanpa ribet.",
      url: "https://nfc.finblossom.id/", // <-- Ganti dengan subdomain NFC final jika berbeda
      ctaLabel: "Jelajahi Produk NFC",
      image: "./assets/nfc-card.jpg",
      imageAlt: "Produk Kartu dan Stand NFC Google Reviews by Finblossom",
      imageFit: "cover",
      imageBg: "#161853",
      highlights: [
        "Satset Review (Google Maps)",
        "Kartu Nama & Stand NFC Custom",
        "Tanpa Biaya Bulanan"
      ]
    },
    {
      id: "web-app",
      slotNumber: "02",
      position: "center",
      roleBadge: "MAIN CLASS ★",
      isPrimary: true,
      title: "Website & Aplikasi",
      subtitle: "Jasa Pembuatan Website, Web App & Mobile App",
      description:
        "Layanan utama Finblossom. Kami merancang dan membangun website modern, sistem kasir/dashboard, hingga aplikasi custom yang cepat & siap scale.",
      url: "https://web.finblossom.id/", // <-- Ganti dengan subdomain Jasa Website final Anda
      ctaLabel: "Mulai Project Web & App",
      image: "./assets/web-app-product.jpg",
      imageAlt: "Ilustrasi 3D Layanan Pembuatan Website dan Aplikasi Finblossom",
      imageFit: "contain",
      imageBg: "#0d0f3d",
      highlights: [
        "Company Profile & Landing Page",
        "Web App, Dashboard & SaaS",
        "UI/UX Modern & SEO Friendly"
      ]
    },
    {
      id: "satset-wedding",
      slotNumber: "03",
      position: "right",
      roleBadge: "WEDDING APP",
      isPrimary: false,
      title: "Satset Wedding",
      subtitle: "Aplikasi Budgeting Persiapan Pernikahan & Undangan Digital",
      description:
        "Aplikasi budgeting persiapan pernikahan dan undangan digital dalam satu genggaman. Atur anggaran, tabungan, syarat KUA, hingga sebar undangan digital bareng pasangan.",
      url: "https://satset-wedding.finblossom.id/",
      ctaLabel: "Buka Satset Wedding",
      image: "./assets/slide-01.jpg",
      imageAlt: "Satset Wedding — Aplikasi Budgeting Persiapan Pernikahan dan Undangan Digital",
      imageFit: "contain",
      imageBg: "#431a99",
      highlights: [
        "Budgeting & Tabungan Nikah",
        "Sinkron 2 Akun & Syarat KUA",
        "Undangan Digital Modern"
      ]
    }
  ]
};
