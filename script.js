/* ==========================================================================
   Lapis Hujan Bogor — Logika Interaktif Toko Online
   ========================================================================== */

// ============================================================================
// KONFIGURASI NOMOR WHATSAPP
// Ubah nilai di bawah dengan nomor WhatsApp tujuan dalam format internasional
// tanpa tanda "+", spasi, atau angka 0 di depan (contoh: 6281234567890).
// ============================================================================
const NOMOR_WA = '6282123156564';

(function () {
  'use strict';

  const STORAGE_KEY_KERANJANG = 'lapis_hujan_bogor_keranjang_v1';
  const JUMLAH_MIN = 1;
  const JUMLAH_MAX = 99;

  // Format angka integer ke mata uang Rupiah (contoh: Rp65.000)
  const pemformatRupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  });

  function formatRupiah(angka) {
    const nilaiAman = Number.isFinite(angka) ? angka : 0;
    return pemformatRupiah.format(nilaiAman);
  }

  // Fungsi tunggal pembuat tautan WhatsApp
  function buatLinkWA(pesan) {
    return 'https://wa.me/' + NOMOR_WA + '?text=' + encodeURIComponent(pesan);
  }

  // Format tampilan nomor WA lokal yang ramah dibaca di halaman Kontak
  function formatNomorTampil(nomorIntl) {
    if (nomorIntl.startsWith('62')) {
      const lokal = '0' + nomorIntl.slice(2);
      return lokal.replace(/(\d{4})(\d{4})(\d+)/, '$1-$2-$3');
    }
    return nomorIntl;
  }

  // Helper pembuat gambar SVG placeholder berkualitas untuk tiap varian produk
  function buatPlaceholderProdukSVG(opsi) {
    const {
      judul,
      warnaLatar1,
      warnaLatar2,
      warnaLapisAtas,
      warnaLapisTengah,
      warnaLapisBawah,
      tipe
    } = opsi;

    let ilustrasi = '';

    if (tipe === 'bolu') {
      // Ilustrasi Bolu Talas Keju bulat lembut
      ilustrasi =
        "<ellipse cx='200' cy='210' rx='118' ry='22' fill='#3B2A20' opacity='0.12'/>" +
        "<ellipse cx='200' cy='200' rx='112' ry='20' fill='#FFFDF9' stroke='#E5D5C3' stroke-width='3'/>" +
        "<path d='M105 155 C105 110, 295 110, 295 155 L295 190 C295 206, 105 206, 105 190 Z' fill='" + warnaLapisAtas + "'/>" +
        "<ellipse cx='200' cy='150' rx='95' ry='28' fill='" + warnaLapisTengah + "'/>" +
        "<rect x='145' y='136' width='26' height='7' rx='3' fill='#F4B942' transform='rotate(-12 145 136)'/>" +
        "<rect x='185' y='132' width='30' height='7' rx='3' fill='#F4B942' transform='rotate(8 185 132)'/>" +
        "<rect x='225' y='138' width='26' height='7' rx='3' fill='#F4B942' transform='rotate(-7 225 138)'/>" +
        "<rect x='165' y='150' width='28' height='7' rx='3' fill='#FFF3C4' transform='rotate(6 165 150)'/>" +
        "<rect x='205' y='148' width='28' height='7' rx='3' fill='#FFF3C4' transform='rotate(-9 205 148)'/>";
    } else if (tipe === 'hampers-mini' || tipe === 'hampers-eksklusif') {
      const jumlahKotak = tipe === 'hampers-eksklusif' ? 3 : 2;
      ilustrasi =
        "<ellipse cx='200' cy='224' rx='130' ry='18' fill='#3B2A20' opacity='0.13'/>" +
        "<rect x='88' y='118' width='224' height='100' rx='14' fill='#FFFDF9' stroke='#7B5EA7' stroke-width='4'/>" +
        "<rect x='80' y='96' width='240' height='30' rx='10' fill='" + warnaLapisAtas + "'/>" +
        "<rect x='188' y='96' width='24' height='122' fill='" + warnaLapisTengah + "'/>" +
        "<path d='M200 96 C178 72, 152 80, 168 96 Z' fill='" + warnaLapisTengah + "'/>" +
        "<path d='M200 96 C222 72, 248 80, 232 96 Z' fill='" + warnaLapisTengah + "'/>" +
        "<rect x='106' y='144' width='64' height='48' rx='8' fill='" + warnaLapisBawah + "' opacity='0.88'/>" +
        (jumlahKotak === 3
          ? "<rect x='230' y='144' width='64' height='48' rx='8' fill='" + warnaLapisAtas + "' opacity='0.88'/>" +
            "<circle cx='262' cy='168' r='10' fill='#F4B942'/>"
          : "<rect x='230' y='144' width='64' height='48' rx='8' fill='#F4B942' opacity='0.88'/>");
    } else {
      // Ilustrasi Kue Lapis Talas dua warna khas Bogor
      ilustrasi =
        "<ellipse cx='200' cy='220' rx='124' ry='18' fill='#3B2A20' opacity='0.12'/>" +
        "<ellipse cx='200' cy='212' rx='118' ry='16' fill='#FFFDF9' stroke='#E5D5C3' stroke-width='3'/>" +
        "<rect x='105' y='162' width='190' height='44' rx='10' fill='" + warnaLapisBawah + "'/>" +
        "<rect x='105' y='128' width='190' height='36' rx='8' fill='" + warnaLapisTengah + "'/>" +
        "<rect x='105' y='92' width='190' height='38' rx='10' fill='" + warnaLapisAtas + "'/>" +
        "<path d='M110 94 Q200 84 290 94 L290 104 Q200 96 110 104 Z' fill='#FFF6DF'/>" +
        "<rect x='132' y='80' width='28' height='7' rx='3' fill='#F4B942' transform='rotate(-10 132 80)'/>" +
        "<rect x='172' y='77' width='30' height='7' rx='3' fill='#F4B942' transform='rotate(7 172 77)'/>" +
        "<rect x='214' y='79' width='28' height='7' rx='3' fill='#F4B942' transform='rotate(-8 214 79)'/>" +
        "<rect x='250' y='82' width='24' height='7' rx='3' fill='#F4B942' transform='rotate(9 250 82)'/>";
    }

    const svg =
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'>" +
      "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>" +
      "<stop offset='0%' stop-color='" + warnaLatar1 + "'/>" +
      "<stop offset='100%' stop-color='" + warnaLatar2 + "'/>" +
      "</linearGradient></defs>" +
      "<rect width='400' height='400' fill='url(%23g)'/>" +
      "<circle cx='340' cy='62' r='44' fill='#FFFFFF' opacity='0.35'/>" +
      "<circle cx='58' cy='332' r='52' fill='#7B5EA7' opacity='0.1'/>" +
      "<g transform='translate(0,44)'>" +
      ilustrasi +
      "</g>" +
      "<text x='200' y='344' text-anchor='middle' font-family='Georgia, serif' font-size='17' font-weight='bold' fill='#3B2A20'>" +
      judul +
      "</text></svg>";

    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  // Gambar fallback universal jika foto asli gagal dimuat (onerror)
  const GAMBAR_FALLBACK = buatPlaceholderProdukSVG({
    judul: 'Lapis Hujan Bogor',
    warnaLatar1: '#F3EBFC',
    warnaLatar2: '#FCECC8',
    warnaLapisAtas: '#7B5EA7',
    warnaLapisTengah: '#F4B942',
    warnaLapisBawah: '#6B4E96',
    tipe: 'lapis'
  });

  // ==========================================================================
  // DATA PRODUK (SATU SUMBER KEBENARAN)
  // Panduan ubah data:
  // - Ubah "harga" menggunakan angka bulat tanpa titik/Rp (contoh: 65000).
  // - Ubah "gambar" dengan path foto asli Anda, contoh: 'assets/lapis-talas-original-keju.webp'.
  // ==========================================================================
  const PRODUK_DATA = [
    {
      id: 'lapis-original-keju',
      nama: 'Lapis Talas Original Keju',
      kategori: 'lapis',
      labelKategori: 'Lapis Talas',
      harga: 65000,
      bestSeller: true,
      deskripsi: 'Perpaduan klasik bolu talas ungu lembut dan lapisan kuning keju, diselimuti krim susu serta parutan keju cheddar melimpah.',
      alt: 'Kue Lapis Talas Original Keju dengan taburan keju parut melimpah',
      gambar: 'assets/lapis-talas-original-keju.webp'
    },
    {
      id: 'lapis-cokelat',
      nama: 'Lapis Talas Cokelat',
      kategori: 'lapis',
      labelKategori: 'Lapis Talas',
      harga: 70000,
      bestSeller: false,
      deskripsi: 'Lapis talas lembut berpadu cokelat Belgia pekat di tengahnya, ditambah serutan cokelat manis yang disukai anak-anak hingga dewasa.',
      alt: 'Kue Lapis Talas Cokelat dengan lapisan cokelat dan parutan cokelat',
      gambar: 'assets/lapis-talas-cokelat.webp'
    },
    {
      id: 'lapis-bogor-brownies-keju',
      nama: 'Lapis Bogor Brownies Keju',
      kategori: 'lapis',
      labelKategori: 'Lapis Bogor',
      harga: 68000,
      bestSeller: false,
      deskripsi: 'Perpaduan kue brownies cokelat premium yang kaya rasa dengan tekstur lapis lembut, diberi krim manis dan ekstra taburan keju parut melimpah.',
      alt: 'Lapis Bogor Brownies Keju dengan ekstra taburan keju parut dan lapisan cokelat premium',
      gambar: 'assets/lapis-bogor-brownies-keju.webp'
    },
    {
      id: 'bolu-talas-keju',
      nama: 'Bolu Talas Keju Premium',
      kategori: 'bolu',
      labelKategori: 'Bolu Talas',
      harga: 75000,
      bestSeller: true,
      deskripsi: 'Bolu panggang bertekstur ekstra empuk dengan adonan talas murni dan keju panggang keemasan yang wangi menggoda.',
      alt: 'Bolu Talas Keju Premium dengan isian dan topping keju melimpah',
      gambar: 'assets/bolu-talas-keju-premium.webp'
    },
    {
      id: 'hampers-mini',
      nama: 'Hampers Mini (3 Varian)',
      kategori: 'hampers',
      labelKategori: 'Paket Hampers',
      harga: 185000,
      bestSeller: false,
      deskripsi: 'Paket bingkisan signature isi 3 toples varian pilihan (Mini Brownie, Cheese Choux, Kastengel) dalam tas anyaman berpita emas yang manis untuk oleh-oleh.',
      alt: 'Hampers Mini 3 Varian Lapis Hujan Bogor dalam tas anyaman signature berpita emas',
      gambar: 'assets/hampers-signature.webp'
    },
    {
      id: 'hampers-eksklusif',
      nama: 'Hampers Eksklusif (6 Varian)',
      kategori: 'hampers',
      labelKategori: 'Paket Hampers',
      harga: 250000,
      bestSeller: false,
      deskripsi: 'Kemasan eksklusif berisi 6 kotak ukuran spesial Lapis & Bolu Talas untuk acara keluarga besar, relasi bisnis, dan hantaran kantor.',
      alt: 'Kotak Hampers Eksklusif Lapis Hujan Bogor berisi enam varian lengkap',
      gambar: 'assets/hampers-eksklusif.webp'
    }
  ];

  // ==========================================================================
  // STATE APLIKASI
  // ==========================================================================
  let filterAktif = 'semua';
  let keranjang = [];
  const jumlahKartu = {};
  let timerToast = null;

  PRODUK_DATA.forEach(function (produk) {
    jumlahKartu[produk.id] = 1;
  });

  function cariProduk(produkId) {
    return PRODUK_DATA.find(function (item) {
      return item.id === produkId;
    });
  }

  function normalisasiJumlah(nilai) {
    const angka = parseInt(nilai, 10);
    if (Number.isNaN(angka) || angka < JUMLAH_MIN) {
      return JUMLAH_MIN;
    }
    if (angka > JUMLAH_MAX) {
      return JUMLAH_MAX;
    }
    return angka;
  }

  // Muat keranjang dari localStorage secara aman
  function muatKeranjang() {
    try {
      const mentah = window.localStorage.getItem(STORAGE_KEY_KERANJANG);
      if (!mentah) {
        return [];
      }
      const terurai = JSON.parse(mentah);
      if (!Array.isArray(terurai)) {
        return [];
      }

      const hasilBersih = [];
      terurai.forEach(function (entri) {
        if (!entri || typeof entri.id !== 'string') {
          return;
        }
        const produkValid = cariProduk(entri.id);
        if (!produkValid) {
          return;
        }
        const sudahAda = hasilBersih.find(function (x) {
          return x.id === entri.id;
        });
        const qty = normalisasiJumlah(entri.jumlah);
        if (sudahAda) {
          sudahAda.jumlah = normalisasiJumlah(sudahAda.jumlah + qty);
        } else {
          hasilBersih.push({ id: entri.id, jumlah: qty });
        }
      });

      return hasilBersih;
    } catch (_err) {
      return [];
    }
  }

  function simpanKeranjang() {
    try {
      window.localStorage.setItem(STORAGE_KEY_KERANJANG, JSON.stringify(keranjang));
    } catch (_err) {
      // Abaikan jika penyimpanan browser dibatasi
    }
  }

  // Hitung total item & total harga dari data keranjang (satu sumber kebenaran)
  function hitungRingkasanKeranjang() {
    let totalItem = 0;
    let totalHarga = 0;

    keranjang.forEach(function (item) {
      const produk = cariProduk(item.id);
      if (!produk) {
        return;
      }
      const qty = normalisasiJumlah(item.jumlah);
      totalItem += qty;
      totalHarga += produk.harga * qty;
    });

    return { totalItem: totalItem, totalHarga: totalHarga };
  }

  function buatPesanProdukTunggal(produk, jumlah) {
    const subtotal = produk.harga * jumlah;
    return (
      'Halo Lapis Hujan Bogor, saya ingin pesan:\n' +
      '- ' + jumlah + 'x ' + produk.nama + ' (' + formatRupiah(subtotal) + ')\n\n' +
      'Mohon informasi ketersediaan stok dan pengirimannya. Terima kasih!'
    );
  }

  function buatPesanKeranjang(namaPemesan, alamatPemesan) {
    const barisItem = [];
    let total = 0;

    keranjang.forEach(function (item) {
      const produk = cariProduk(item.id);
      if (!produk) {
        return;
      }
      const qty = normalisasiJumlah(item.jumlah);
      const subtotal = produk.harga * qty;
      total += subtotal;
      barisItem.push('- ' + qty + 'x ' + produk.nama + ' (' + formatRupiah(subtotal) + ')');
    });

    const namaFinal = namaPemesan.trim() || '-';
    const alamatFinal = alamatPemesan.trim() || '-';

    return (
      'Halo Lapis Hujan Bogor, saya ingin pesan:\n' +
      barisItem.join('\n') +
      '\n\nTotal: ' + formatRupiah(total) +
      '\nNama: ' + namaFinal +
      '\nAlamat: ' + alamatFinal
    );
  }

  // Pasang fallback gambar jika sumber gambar gagal dimuat
  function pasangFallbackGambar(imgEl) {
    imgEl.addEventListener('error', function onImgError() {
      imgEl.removeEventListener('error', onImgError);
      imgEl.src = GAMBAR_FALLBACK;
    });
  }

  // ==========================================================================
  // INISIALISASI SETELAH DOM SIAP
  // ==========================================================================
  document.addEventListener('DOMContentLoaded', function () {
    const navbarWrapper = document.getElementById('navbar');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    const productsGrid = document.getElementById('productsGrid');
    const filterTabs = document.querySelectorAll('.filter-tab[data-filter]');

    const cartOpenBtn = document.getElementById('cartOpenBtn');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartBackdrop = document.getElementById('cartBackdrop');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartBadge = document.getElementById('cartBadge');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const cartCheckoutBtn = document.getElementById('cartCheckoutBtn');
    const cartCustomerName = document.getElementById('cartCustomerName');
    const cartCustomerAddress = document.getElementById('cartCustomerAddress');

    const toastNotification = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');
    const toastOpenCartBtn = document.getElementById('toastOpenCartBtn');

    const contactForm = document.getElementById('contactForm');
    const contactNameInput = document.getElementById('contactName');
    const contactMessageInput = document.getElementById('contactMessage');
    const contactNameError = document.getElementById('contactNameError');
    const contactMessageError = document.getElementById('contactMessageError');

    // Perbarui tahun footer & nomor tampilan WA
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const waDisplayLink = document.getElementById('waDisplayLink');
    if (waDisplayLink) {
      waDisplayLink.textContent = formatNomorTampil(NOMOR_WA);
    }

    // Pasang fallback pada gambar statis (Hero & Cerita Kami)
    document.querySelectorAll('img').forEach(pasangFallbackGambar);

    // Hubungkan semua tombol/link WhatsApp statis melalui satu fungsi buatLinkWA()
    const pesanUmumWA = 'Halo Lapis Hujan Bogor, saya ingin bertanya tentang oleh-oleh lapis & bolu talas.';
    const tautanWAStatis = document.querySelectorAll(
      '.js-wa-hero, .js-wa-number-link, .js-wa-footer, .js-wa-floating'
    );
    tautanWAStatis.forEach(function (tautan) {
      tautan.setAttribute('href', buatLinkWA(pesanUmumWA));
      tautan.setAttribute('target', '_blank');
      tautan.setAttribute('rel', 'noopener noreferrer');
    });

    // Muat state keranjang awal
    keranjang = muatKeranjang();

    // ------------------------------------------------------------------------
    // MENU HAMBURGER & NAVIGASI
    // ------------------------------------------------------------------------
    function tutupMenuMobile() {
      if (!navMenu || !hamburgerBtn) {
        return;
      }
      navMenu.classList.remove('is-open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      hamburgerBtn.setAttribute('aria-label', 'Buka menu navigasi');
    }

    function bukaMenuMobile() {
      if (!navMenu || !hamburgerBtn) {
        return;
      }
      navMenu.classList.add('is-open');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
      hamburgerBtn.setAttribute('aria-label', 'Tutup menu navigasi');
    }

    if (hamburgerBtn && navMenu) {
      hamburgerBtn.addEventListener('click', function () {
        const sedangTerbuka = hamburgerBtn.getAttribute('aria-expanded') === 'true';
        if (sedangTerbuka) {
          tutupMenuMobile();
        } else {
          bukaMenuMobile();
        }
      });

      // Tutup menu otomatis saat tautan menu diklik
      navMenu.querySelectorAll('a').forEach(function (tautan) {
        tautan.addEventListener('click', function () {
          tutupMenuMobile();
        });
      });
    }

    // Efek bayangan navbar saat halaman di-scroll
    window.addEventListener('scroll', function () {
      if (!navbarWrapper) {
        return;
      }
      if (window.scrollY > 12) {
        navbarWrapper.classList.add('is-scrolled');
      } else {
        navbarWrapper.classList.remove('is-scrolled');
      }
    }, { passive: true });

    // Sorot menu aktif sesuai section yang sedang terlihat
    function aturMenuAktif(sectionId) {
      navLinks.forEach(function (link) {
        if (link.getAttribute('data-section') === sectionId) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }

    if ('IntersectionObserver' in window) {
      const sectionList = document.querySelectorAll('main section[id]');
      const sectionObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              aturMenuAktif(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-35% 0px -50% 0px',
          threshold: 0
        }
      );

      sectionList.forEach(function (section) {
        sectionObserver.observe(section);
      });
    }

    // Animasi fade-in lembut saat elemen muncul di viewport
    const elemenFade = document.querySelectorAll('.fade-in');
    if ('IntersectionObserver' in window) {
      document.documentElement.classList.add('js-anim-ready');
      const fadeObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12
        }
      );

      elemenFade.forEach(function (el) {
        fadeObserver.observe(el);
      });
    } else {
      elemenFade.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }

    // ------------------------------------------------------------------------
    // RENDER & INTERAKSI PRODUK
    // ------------------------------------------------------------------------
    function renderProduk() {
      if (!productsGrid) {
        return;
      }

      const produkTersaring = PRODUK_DATA.filter(function (produk) {
        return filterAktif === 'semua' || produk.kategori === filterAktif;
      });

      productsGrid.innerHTML = '';

      produkTersaring.forEach(function (produk) {
        const qtySaatIni = normalisasiJumlah(jumlahKartu[produk.id]);
        jumlahKartu[produk.id] = qtySaatIni;

        const kartu = document.createElement('article');
        kartu.className = 'product-card';
        kartu.setAttribute('data-product-id', produk.id);

        // Wadah gambar produk
        const imageWrap = document.createElement('div');
        imageWrap.className = 'product-image-wrap';

        const img = document.createElement('img');
        img.src = produk.gambar;
        img.alt = produk.alt;
        img.width = 400;
        img.height = 400;
        img.loading = 'lazy';
        pasangFallbackGambar(img);
        imageWrap.appendChild(img);

        if (produk.bestSeller) {
          const badge = document.createElement('span');
          badge.className = 'badge-best-seller';
          badge.textContent = 'Best Seller';
          imageWrap.appendChild(badge);
        }

        // Isi kartu produk
        const body = document.createElement('div');
        body.className = 'product-body';

        const catLabel = document.createElement('span');
        catLabel.className = 'product-category-label';
        catLabel.textContent = produk.labelKategori;

        const title = document.createElement('h3');
        title.className = 'product-name';
        title.textContent = produk.nama;

        const desc = document.createElement('p');
        desc.className = 'product-desc';
        desc.textContent = produk.deskripsi;

        // Baris harga + kontrol jumlah
        const priceRow = document.createElement('div');
        priceRow.className = 'product-price-row';

        const priceEl = document.createElement('span');
        priceEl.className = 'product-price';
        priceEl.textContent = formatRupiah(produk.harga);

        const qtyControl = document.createElement('div');
        qtyControl.className = 'qty-control';
        qtyControl.setAttribute('aria-label', 'Jumlah ' + produk.nama);

        const btnMinus = document.createElement('button');
        btnMinus.type = 'button';
        btnMinus.className = 'qty-btn';
        btnMinus.textContent = '-';
        btnMinus.setAttribute('aria-label', 'Kurangi jumlah ' + produk.nama);
        btnMinus.disabled = qtySaatIni <= JUMLAH_MIN;

        const qtyInput = document.createElement('input');
        qtyInput.type = 'number';
        qtyInput.className = 'qty-input';
        qtyInput.min = String(JUMLAH_MIN);
        qtyInput.max = String(JUMLAH_MAX);
        qtyInput.value = String(qtySaatIni);
        qtyInput.setAttribute('aria-label', 'Input jumlah ' + produk.nama);

        const btnPlus = document.createElement('button');
        btnPlus.type = 'button';
        btnPlus.className = 'qty-btn';
        btnPlus.textContent = '+';
        btnPlus.setAttribute('aria-label', 'Tambah jumlah ' + produk.nama);
        btnPlus.disabled = qtySaatIni >= JUMLAH_MAX;

        qtyControl.appendChild(btnMinus);
        qtyControl.appendChild(qtyInput);
        qtyControl.appendChild(btnPlus);

        priceRow.appendChild(priceEl);
        priceRow.appendChild(qtyControl);

        // Tombol aksi kartu: Tambah ke keranjang & Beli via WhatsApp
        const actions = document.createElement('div');
        actions.className = 'product-actions';

        const btnTambah = document.createElement('button');
        btnTambah.type = 'button';
        btnTambah.className = 'btn btn-outline btn-add-cart';
        btnTambah.textContent = 'Tambah';

        const btnBeliWA = document.createElement('a');
        btnBeliWA.className = 'btn btn-wa btn-buy-wa';
        btnBeliWA.target = '_blank';
        btnBeliWA.rel = 'noopener noreferrer';
        btnBeliWA.textContent = 'Beli via WhatsApp';
        btnBeliWA.href = buatLinkWA(buatPesanProdukTunggal(produk, qtySaatIni));

        function perbaruiQtyKartu(nilaiBaru) {
          const nilaiValid = normalisasiJumlah(nilaiBaru);
          jumlahKartu[produk.id] = nilaiValid;
          qtyInput.value = String(nilaiValid);
          btnMinus.disabled = nilaiValid <= JUMLAH_MIN;
          btnPlus.disabled = nilaiValid >= JUMLAH_MAX;
          btnBeliWA.href = buatLinkWA(buatPesanProdukTunggal(produk, nilaiValid));
        }

        btnMinus.addEventListener('click', function () {
          perbaruiQtyKartu(jumlahKartu[produk.id] - 1);
        });

        btnPlus.addEventListener('click', function () {
          perbaruiQtyKartu(jumlahKartu[produk.id] + 1);
        });

        qtyInput.addEventListener('change', function () {
          perbaruiQtyKartu(qtyInput.value);
        });

        btnTambah.addEventListener('click', function () {
          tambahKeKeranjang(produk.id, jumlahKartu[produk.id]);
        });

        actions.appendChild(btnTambah);
        actions.appendChild(btnBeliWA);

        body.appendChild(catLabel);
        body.appendChild(title);
        body.appendChild(desc);
        body.appendChild(priceRow);
        body.appendChild(actions);

        kartu.appendChild(imageWrap);
        kartu.appendChild(body);
        productsGrid.appendChild(kartu);
      });
    }

    // Event tab filter kategori produk
    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const kategoriDipilih = tab.getAttribute('data-filter') || 'semua';
        filterAktif = kategoriDipilih;

        filterTabs.forEach(function (t) {
          const aktif = t === tab;
          t.classList.toggle('active', aktif);
          t.setAttribute('aria-selected', aktif ? 'true' : 'false');
        });

        renderProduk();
      });
    });

    // ------------------------------------------------------------------------
    // KERANJANG MINI (PANEL SAMPING)
    // ------------------------------------------------------------------------
    function tampilkanToast(pesan) {
      if (!toastNotification || !toastMessage) {
        return;
      }
      toastMessage.textContent = pesan;
      toastNotification.hidden = false;

      if (timerToast) {
        window.clearTimeout(timerToast);
      }
      timerToast = window.setTimeout(function () {
        toastNotification.hidden = true;
      }, 3600);
    }

    function renderKeranjang() {
      const ringkasan = hitungRingkasanKeranjang();

      if (cartBadge) {
        cartBadge.textContent = String(ringkasan.totalItem);
      }

      if (cartTotalPrice) {
        cartTotalPrice.textContent = formatRupiah(ringkasan.totalHarga);
      }

      if (cartCheckoutBtn) {
        cartCheckoutBtn.disabled = keranjang.length === 0;
      }

      if (!cartItemsContainer) {
        return;
      }

      cartItemsContainer.innerHTML = '';

      if (keranjang.length === 0) {
        const emptyBox = document.createElement('div');
        emptyBox.className = 'cart-empty';
        emptyBox.innerHTML =
          '<div class="cart-empty-icon" aria-hidden="true">🧺</div>' +
          '<p class="cart-empty-title">Keranjang masih kosong</p>' +
          '<p class="cart-empty-desc">Yuk pilih Lapis Talas, Bolu, atau Hampers favorit Anda.</p>';
        cartItemsContainer.appendChild(emptyBox);
        return;
      }

      const list = document.createElement('ul');
      list.className = 'cart-items-list';

      keranjang.forEach(function (entri) {
        const produk = cariProduk(entri.id);
        if (!produk) {
          return;
        }
        const qty = normalisasiJumlah(entri.jumlah);
        const subtotal = produk.harga * qty;

        const li = document.createElement('li');
        li.className = 'cart-item';
        li.setAttribute('data-cart-id', produk.id);

        const img = document.createElement('img');
        img.className = 'cart-item-img';
        img.src = produk.gambar;
        img.alt = produk.nama;
        img.width = 64;
        img.height = 64;
        pasangFallbackGambar(img);

        const info = document.createElement('div');

        const topRow = document.createElement('div');
        topRow.className = 'cart-item-top';

        const nameEl = document.createElement('h3');
        nameEl.className = 'cart-item-name';
        nameEl.textContent = produk.nama;

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'cart-remove-btn';
        removeBtn.textContent = 'Hapus';
        removeBtn.setAttribute('aria-label', 'Hapus ' + produk.nama + ' dari keranjang');
        removeBtn.addEventListener('click', function () {
          hapusDariKeranjang(produk.id);
        });

        topRow.appendChild(nameEl);
        topRow.appendChild(removeBtn);

        const unitEl = document.createElement('p');
        unitEl.className = 'cart-item-unit';
        unitEl.textContent = formatRupiah(produk.harga) + ' / kotak';

        const bottomRow = document.createElement('div');
        bottomRow.className = 'cart-item-bottom';

        const qtyControl = document.createElement('div');
        qtyControl.className = 'qty-control';

        const btnMinus = document.createElement('button');
        btnMinus.type = 'button';
        btnMinus.className = 'qty-btn';
        btnMinus.textContent = '-';
        btnMinus.setAttribute('aria-label', 'Kurangi jumlah ' + produk.nama + ' di keranjang');
        btnMinus.disabled = qty <= JUMLAH_MIN;
        btnMinus.addEventListener('click', function () {
          ubahJumlahKeranjang(produk.id, qty - 1);
        });

        const qtyInput = document.createElement('input');
        qtyInput.type = 'number';
        qtyInput.className = 'qty-input';
        qtyInput.min = String(JUMLAH_MIN);
        qtyInput.max = String(JUMLAH_MAX);
        qtyInput.value = String(qty);
        qtyInput.setAttribute('aria-label', 'Jumlah ' + produk.nama + ' di keranjang');
        qtyInput.addEventListener('change', function () {
          ubahJumlahKeranjang(produk.id, qtyInput.value);
        });

        const btnPlus = document.createElement('button');
        btnPlus.type = 'button';
        btnPlus.className = 'qty-btn';
        btnPlus.textContent = '+';
        btnPlus.setAttribute('aria-label', 'Tambah jumlah ' + produk.nama + ' di keranjang');
        btnPlus.disabled = qty >= JUMLAH_MAX;
        btnPlus.addEventListener('click', function () {
          ubahJumlahKeranjang(produk.id, qty + 1);
        });

        qtyControl.appendChild(btnMinus);
        qtyControl.appendChild(qtyInput);
        qtyControl.appendChild(btnPlus);

        const subtotalEl = document.createElement('strong');
        subtotalEl.className = 'cart-item-subtotal';
        subtotalEl.textContent = formatRupiah(subtotal);

        bottomRow.appendChild(qtyControl);
        bottomRow.appendChild(subtotalEl);

        info.appendChild(topRow);
        info.appendChild(unitEl);
        info.appendChild(bottomRow);

        li.appendChild(img);
        li.appendChild(info);
        list.appendChild(li);
      });

      cartItemsContainer.appendChild(list);
    }

    function tambahKeKeranjang(produkId, jumlah) {
      const produk = cariProduk(produkId);
      if (!produk) {
        return;
      }

      const tambahan = normalisasiJumlah(jumlah);
      const entriAda = keranjang.find(function (item) {
        return item.id === produkId;
      });

      if (entriAda) {
        entriAda.jumlah = normalisasiJumlah(entriAda.jumlah + tambahan);
      } else {
        keranjang.push({ id: produkId, jumlah: tambahan });
      }

      simpanKeranjang();
      renderKeranjang();
      tampilkanToast(tambahan + 'x ' + produk.nama + ' masuk keranjang');
    }

    function ubahJumlahKeranjang(produkId, jumlahBaru) {
      const entri = keranjang.find(function (item) {
        return item.id === produkId;
      });
      if (!entri) {
        return;
      }
      entri.jumlah = normalisasiJumlah(jumlahBaru);
      simpanKeranjang();
      renderKeranjang();
    }

    function hapusDariKeranjang(produkId) {
      keranjang = keranjang.filter(function (item) {
        return item.id !== produkId;
      });
      simpanKeranjang();
      renderKeranjang();
    }

    function bukaKeranjang() {
      if (!cartDrawer || !cartBackdrop || !cartOpenBtn) {
        return;
      }
      tutupMenuMobile();
      cartBackdrop.hidden = false;
      cartDrawer.hidden = false;
      document.body.classList.add('scroll-locked');
      cartOpenBtn.setAttribute('aria-expanded', 'true');
      if (toastNotification) {
        toastNotification.hidden = true;
      }
      if (cartCloseBtn) {
        cartCloseBtn.focus();
      }
    }

    function tutupKeranjang() {
      if (!cartDrawer || !cartBackdrop || !cartOpenBtn) {
        return;
      }
      cartBackdrop.hidden = true;
      cartDrawer.hidden = true;
      document.body.classList.remove('scroll-locked');
      cartOpenBtn.setAttribute('aria-expanded', 'false');
      cartOpenBtn.focus();
    }

    if (cartOpenBtn) {
      cartOpenBtn.addEventListener('click', bukaKeranjang);
    }

    if (toastOpenCartBtn) {
      toastOpenCartBtn.addEventListener('click', bukaKeranjang);
    }

    if (cartCloseBtn) {
      cartCloseBtn.addEventListener('click', tutupKeranjang);
    }

    if (cartBackdrop) {
      cartBackdrop.addEventListener('click', tutupKeranjang);
    }

    if (cartCheckoutBtn) {
      cartCheckoutBtn.addEventListener('click', function () {
        if (keranjang.length === 0) {
          return;
        }
        const nama = cartCustomerName ? cartCustomerName.value : '';
        const alamat = cartCustomerAddress ? cartCustomerAddress.value : '';
        const urlWA = buatLinkWA(buatPesanKeranjang(nama, alamat));
        window.open(urlWA, '_blank', 'noopener,noreferrer');
      });
    }

    // Tutup panel keranjang atau menu hamburger dengan tombol Escape
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') {
        return;
      }
      if (cartDrawer && !cartDrawer.hidden) {
        tutupKeranjang();
        return;
      }
      if (navMenu && navMenu.classList.contains('is-open')) {
        tutupMenuMobile();
        if (hamburgerBtn) {
          hamburgerBtn.focus();
        }
      }
    });

    // ------------------------------------------------------------------------
    // FORM KONTAK WHATSAPP
    // ------------------------------------------------------------------------
    function bersihkanErrorForm() {
      if (contactNameInput && contactNameError) {
        contactNameInput.classList.remove('is-invalid');
        contactNameError.textContent = '';
      }
      if (contactMessageInput && contactMessageError) {
        contactMessageInput.classList.remove('is-invalid');
        contactMessageError.textContent = '';
      }
    }

    if (contactNameInput) {
      contactNameInput.addEventListener('input', function () {
        if (contactNameInput.value.trim().length > 0 && contactNameError) {
          contactNameInput.classList.remove('is-invalid');
          contactNameError.textContent = '';
        }
      });
    }

    if (contactMessageInput) {
      contactMessageInput.addEventListener('input', function () {
        if (contactMessageInput.value.trim().length > 0 && contactMessageError) {
          contactMessageInput.classList.remove('is-invalid');
          contactMessageError.textContent = '';
        }
      });
    }

    if (contactForm && contactNameInput && contactMessageInput) {
      contactForm.addEventListener('submit', function (event) {
        event.preventDefault();
        bersihkanErrorForm();

        const nama = contactNameInput.value.trim();
        const pesan = contactMessageInput.value.trim();
        let valid = true;

        if (!nama) {
          contactNameInput.classList.add('is-invalid');
          if (contactNameError) {
            contactNameError.textContent = 'Mohon isi nama lengkap Anda terlebih dahulu.';
          }
          valid = false;
        }

        if (!pesan) {
          contactMessageInput.classList.add('is-invalid');
          if (contactMessageError) {
            contactMessageError.textContent = 'Mohon tuliskan pesan atau pertanyaan Anda.';
          }
          valid = false;
        }

        if (!valid) {
          if (!nama) {
            contactNameInput.focus();
          } else {
            contactMessageInput.focus();
          }
          return;
        }

        const pesanWA =
          'Halo Lapis Hujan Bogor, saya ' + nama + '.\n' +
          'Pesan:\n' + pesan;

        window.open(buatLinkWA(pesanWA), '_blank', 'noopener,noreferrer');
      });
    }

    // Render awal produk dan keranjang
    renderProduk();
    renderKeranjang();
  });
})();
