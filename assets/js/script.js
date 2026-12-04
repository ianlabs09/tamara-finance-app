// ============================================================================
// 1. DATABASE LOCALSTORAGE (PENYIMPANAN PERMANEN DI BROWSER)
// ============================================================================

const STORAGE_KEY = "tamara_finance_db";

const NAMA_BULAN = {
  "01": "Januari",
  "02": "Februari",
  "03": "Maret",
  "04": "April",
  "05": "Mei",
  "06": "Juni",
  "07": "Juli",
  "08": "Agustus",
  "09": "September",
  10: "Oktober",
  11: "November",
  12: "Desember",
};

const SINGKATAN_BULAN = {
  "01": "Jan",
  "02": "Feb",
  "03": "Mar",
  "04": "Apr",
  "05": "Mei",
  "06": "Jun",
  "07": "Jul",
  "08": "Agu",
  "09": "Sep",
  10: "Okt",
  11: "Nov",
  12: "Des",
};

function getTanggalHariIniISO() {
  const now = new Date();
  const tahun = now.getFullYear();
  const bulan = String(now.getMonth() + 1).padStart(2, "0");
  const hari = String(now.getDate()).padStart(2, "0");
  return `${tahun}-${bulan}-${hari}`;
}

function buatIdUnik() {
  return `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

// Data bawaan saat aplikasi pertama kali dijalankan di browser baru
function getDefaultData() {
  const hariIni = getTanggalHariIniISO();

  return {
    klien: [
      {
        id: "klien-1",
        namaPerusahaan: "PT. Teknologi Nusantara",
        namaPic: "Budi Susanto",
        telepon: "0812-3456-7890",
        email: "finance@teknologi.co.id",
      },
      {
        id: "klien-2",
        namaPerusahaan: "Dinas Komunikasi & Informatika",
        namaPic: "Ibu Ratna",
        telepon: "(021) 555-1234",
        email: "info@diskominfo.go.id",
      },
    ],
    vendor: [
      {
        id: "vendor-1",
        namaVendor: "PT. Cloud Server Indonesia",
        kategori: "Hosting & Infrastruktur",
        pic: "0811-9988-7766",
        email: "billing@cloudserver.id",
      },
    ],
    layanan: [
      {
        id: "layanan-1",
        kode: "SRV-001",
        namaLayanan: "Pengembangan Aplikasi Web Custom",
        satuan: "Lot",
        harga: 25000000,
      },
    ],
    po: [
      {
        id: "po-1",
        noPo: "PO/CSA/26/P095522",
        tanggalRaw: "2026-08-07",
        klien: "PT. Ciptajaya Sejahtera Abadi",
        nilai: 21778300,
        status: "Baru",
      },
      {
        id: "po-2",
        noPo: "PO-TN-2026-099",
        tanggalRaw: "2026-09-15",
        klien: "PT. Teknologi Nusantara",
        nilai: 12500000,
        status: "Diproses",
      },
      {
        id: "po-3",
        noPo: "PO-DIS-26-01",
        tanggalRaw: "2026-09-10",
        klien: "Dinas Komunikasi & Informatika",
        nilai: 28000000,
        status: "Ditagihkan",
      },
    ],
    invoice: [
      {
        id: "inv-1",
        noInvoice: "INV/2026/10/003",
        tanggalRaw: "2026-10-01",
        klien: "PT. Teknologi Nusantara",
        total: 12500000,
        status: "Belum Dibayar",
      },
      {
        id: "inv-2",
        noInvoice: "INV/2026/10/002",
        tanggalRaw: "2026-09-28",
        klien: "CV. Makmur Jaya Abadi",
        total: 4250000,
        status: "Lunas",
      },
      {
        id: "inv-3",
        noInvoice: "INV/2026/09/015",
        tanggalRaw: "2026-09-20",
        klien: "PT. Maju Mundur Sentosa",
        total: 7800000,
        status: "Draft",
      },
    ],
    kas: [
      {
        id: "kas-1",
        tanggalRaw: hariIni,
        jenis: "masuk",
        keterangan: "DP Proyek Sistem Keuangan TAMARA",
        kategori: "Pendapatan Klien",
        nominal: 18500000,
      },
      {
        id: "kas-2",
        tanggalRaw: "2026-10-04",
        jenis: "keluar",
        keterangan: "Pembayaran Hosting & Domain Tahunan",
        kategori: "Biaya Operasional",
        nominal: 1500000,
      },
      {
        id: "kas-3",
        tanggalRaw: "2026-10-02",
        jenis: "masuk",
        keterangan: "Pelunasan INV/2026/10/001",
        kategori: "Pendapatan Klien",
        nominal: 28000000,
      },
    ],
    pengaturan: {
      companyName: "Tamara Royal Inti Digital",
      companyAddress: "Gedung Perkantoran Sudirman, Lt 12. Jakarta Selatan",
      bankInfo: "BCA - 1234567890 a/n PT Tamara Royal Inti Digital",
      ppnRate: 11,
    },
  };
}

function getDatabase() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (error) {
    console.warn("Data localStorage rusak, memuat ulang data awal.", error);
  }

  const defaultData = getDefaultData();
  saveDatabase(defaultData);
  return defaultData;
}

function saveDatabase(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

// ============================================================================
// 2. FUNGSI PEMBANTU (HELPERS)
// ============================================================================

let toastTimer;

function tampilkanToast(pesan) {
  let toast = document.querySelector(".toast-notification");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast-notification";
    document.body.appendChild(toast);
  }

  clearTimeout(toastTimer);
  toast.textContent = pesan;
  toast.classList.add("show");

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function formatTanggalID(tanggalInput) {
  const tanggalObj =
    tanggalInput instanceof Date
      ? tanggalInput
      : new Date(`${tanggalInput}T00:00:00`);

  return tanggalObj.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatRupiah(angka) {
  return `Rp ${Number(angka).toLocaleString("id-ID")}`;
}

function tutupModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
}

function bukaModalEdit(modalId, judulEdit) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  const title = modal.querySelector(".modal-title");
  const submitBtn = modal.querySelector('button[type="submit"]');
  if (title) title.textContent = judulEdit;
  if (submitBtn) submitBtn.textContent = "Simpan Perubahan";

  modal.classList.add("active");
  const firstInput = modal.querySelector("input, select, textarea");
  if (firstInput) firstInput.focus();
}

function catatPelunasanKeKas(db, invoice) {
  db.kas.unshift({
    id: buatIdUnik(),
    tanggalRaw: getTanggalHariIniISO(),
    jenis: "masuk",
    keterangan: `Pelunasan ${invoice.noInvoice} (${invoice.klien})`,
    kategori: "Pendapatan Klien",
    nominal: Number(invoice.total),
  });
}

// ============================================================================
// 3. KOMPONEN GLOBAL (TAB, PENCARIAN, MODAL, HAPUS BARIS)
// ============================================================================

function initTabs() {
  const tabButtons = document.querySelectorAll(".tab");
  const tabContents = document.querySelectorAll(".tab-content");
  const topbarTitle = document.querySelector(".topbar-title");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      button.classList.add("active");
      const targetContent = document.getElementById(button.dataset.target);
      if (targetContent) targetContent.classList.add("active");

      if (topbarTitle && topbarTitle.textContent.startsWith("Master Data")) {
        topbarTitle.textContent = `Master Data / ${button.textContent.trim()}`;
      }
    });
  });
}

function initTableFilter() {
  const actionBars = document.querySelectorAll(".action-bar");

  actionBars.forEach((bar) => {
    const searchInput = bar.querySelector(".search-input");
    const filterSelect = bar.querySelector(".filter-select");
    const container =
      bar.closest(".tab-content") || bar.closest(".content-area");

    if (!container) return;

    const isStatusFilter = filterSelect && filterSelect.id !== "filter-month";

    function filterTable() {
      const tableRows = container.querySelectorAll("tbody tr");
      const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
      const selectedStatus = isStatusFilter
        ? filterSelect.value.toLowerCase()
        : "";

      tableRows.forEach((row) => {
        const rowText = row.textContent.toLowerCase();
        const badge = row.querySelector(".badge");
        const badgeText = badge ? badge.textContent.toLowerCase() : "";

        const matchKeyword = rowText.includes(keyword);
        const matchStatus =
          selectedStatus === "" || badgeText.includes(selectedStatus);

        row.style.display = matchKeyword && matchStatus ? "" : "none";
      });
    }

    if (searchInput) searchInput.addEventListener("input", filterTable);
    if (isStatusFilter) filterSelect.addEventListener("change", filterTable);
  });
}

function initModals() {
  const modalTriggers = document.querySelectorAll("[data-modal]");
  const modalOverlays = document.querySelectorAll(".modal-overlay");

  modalOverlays.forEach((overlay) => {
    const closeBtn = overlay.querySelector(".modal-close");
    const cancelBtn = overlay.querySelector(".btn-cancel");
    const closeOverlay = () => overlay.classList.remove("active");

    // Simpan teks judul & tombol bawaan agar bisa dikembalikan setelah mode Edit
    const modalTitle = overlay.querySelector(".modal-title");
    const submitBtn = overlay.querySelector('button[type="submit"]');
    if (modalTitle && !modalTitle.dataset.defaultText) {
      modalTitle.dataset.defaultText = modalTitle.textContent;
    }
    if (submitBtn && !submitBtn.dataset.defaultText) {
      submitBtn.dataset.defaultText = submitBtn.textContent;
    }

    if (closeBtn) closeBtn.addEventListener("click", closeOverlay);
    if (cancelBtn) cancelBtn.addEventListener("click", closeOverlay);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeOverlay();
    });
  });

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetModal = document.getElementById(trigger.dataset.modal);
      if (!targetModal) return;

      // Reset form & kembalikan judul/tombol ke mode Tambah
      const form = targetModal.querySelector("form");
      if (form) {
        delete form.dataset.editId;
        form.reset();
      }

      const modalTitle = targetModal.querySelector(".modal-title");
      const submitBtn = targetModal.querySelector('button[type="submit"]');
      if (modalTitle && modalTitle.dataset.defaultText) {
        modalTitle.textContent = modalTitle.dataset.defaultText;
      }
      if (submitBtn && submitBtn.dataset.defaultText) {
        submitBtn.textContent = submitBtn.dataset.defaultText;
      }

      const tipeKas = trigger.dataset.tipe;
      if (tipeKas) {
        const selectJenis = document.getElementById("input-jenis-kas");
        if (selectJenis) selectJenis.value = tipeKas;
        if (modalTitle) {
          modalTitle.textContent =
            tipeKas === "masuk"
              ? "Catat Kas Masuk (Pemasukan)"
              : "Catat Kas Keluar (Pengeluaran)";
        }
      }

      targetModal.classList.add("active");
      const firstInput = targetModal.querySelector("input, select, textarea");
      if (firstInput) firstInput.focus();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document
      .querySelectorAll(".modal-overlay.active")
      .forEach((overlay) => overlay.classList.remove("active"));
  });
}

function initDeleteRow() {
  document.addEventListener("click", (e) => {
    const isDeleteLink =
      e.target.classList.contains("action-link") &&
      e.target.classList.contains("text-danger");

    if (!isDeleteLink) return;

    const row = e.target.closest("tr");
    if (!row) return;

    const namaData = row.querySelector("td").textContent.trim();
    if (!confirm(`Yakin ingin menghapus data "${namaData}"?`)) return;

    // Hapus data secara permanen dari localStorage sesuai koleksi & id baris
    const { koleksi, id } = row.dataset;
    if (koleksi && id) {
      const db = getDatabase();
      if (Array.isArray(db[koleksi])) {
        db[koleksi] = db[koleksi].filter((item) => item.id !== id);
        saveDatabase(db);
      }
    }

    row.remove();
    tampilkanToast(`Data "${namaData}" berhasil dihapus!`);
  });
}

// ============================================================================
// 4. MODUL DASHBOARD (KARTU RINGKASAN, GRAFIK ARUS KAS, AKTIVITAS TERKINI)
// ============================================================================

function renderDashboard() {
  const elSaldo = document.getElementById("dash-saldo-kas");
  const elPiutang = document.getElementById("dash-total-piutang");
  const elPendapatan = document.getElementById("dash-pendapatan-bulan");
  const elChart = document.getElementById("dash-chart-box");
  const elAktivitas = document.getElementById("dash-aktivitas-tbody");

  // Keluar jika bukan di halaman index.html
  if (!elSaldo || !elPiutang || !elPendapatan) return;

  const db = getDatabase();
  const bulanIni = getTanggalHariIniISO().slice(0, 7); // Format: "YYYY-MM"

  // 1. Hitung Total Saldo Kas (Seluruh Kas Masuk dikurangi Seluruh Kas Keluar)
  const totalSaldo = db.kas.reduce((total, item) => {
    return item.jenis === "masuk" ? total + item.nominal : total - item.nominal;
  }, 0);

  // 2. Hitung Total Piutang (Seluruh Invoice berstatus "Belum Dibayar")
  const totalPiutang = db.invoice
    .filter((inv) => inv.status === "Belum Dibayar")
    .reduce((total, inv) => total + inv.total, 0);

  // 3. Hitung Pendapatan Bulan Ini (Kas Masuk di bulan kalender saat ini)
  const pendapatanBulanIni = db.kas
    .filter(
      (item) =>
        item.jenis === "masuk" && item.tanggalRaw.slice(0, 7) === bulanIni,
    )
    .reduce((total, item) => total + item.nominal, 0);

  elSaldo.textContent = formatRupiah(totalSaldo);
  elPiutang.textContent = formatRupiah(totalPiutang);
  elPendapatan.textContent = formatRupiah(pendapatanBulanIni);

  // 4. Bangun Grafik Batang Arus Kas (maksimal 6 bulan terakhir)
  if (elChart) {
    const rekapBulan = new Map();

    db.kas.forEach((item) => {
      const periode = item.tanggalRaw.slice(0, 7);
      if (!rekapBulan.has(periode)) {
        rekapBulan.set(periode, { masuk: 0, keluar: 0 });
      }
      const dataBulan = rekapBulan.get(periode);
      if (item.jenis === "masuk") {
        dataBulan.masuk += item.nominal;
      } else {
        dataBulan.keluar += item.nominal;
      }
    });

    const daftarPeriode = Array.from(rekapBulan.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-6);

    const nilaiTertinggi = Math.max(
      ...daftarPeriode.flatMap(([, val]) => [val.masuk, val.keluar]),
      1,
    );

    elChart.innerHTML = daftarPeriode
      .map(([periode, val]) => {
        const [tahun, kodeBulan] = periode.split("-");
        const label = `${SINGKATAN_BULAN[kodeBulan] || kodeBulan} ${tahun.slice(2)}`;
        const tinggiMasuk =
          val.masuk > 0
            ? Math.max(Math.round((val.masuk / nilaiTertinggi) * 100), 6)
            : 0;
        const tinggiKeluar =
          val.keluar > 0
            ? Math.max(Math.round((val.keluar / nilaiTertinggi) * 100), 6)
            : 0;

        return `
          <div class="chart-group">
            <div class="bar-pair">
              <div class="bar bar-in" style="height: ${tinggiMasuk}%;" title="Kas Masuk: ${formatRupiah(val.masuk)}"></div>
              <div class="bar bar-out" style="height: ${tinggiKeluar}%;" title="Kas Keluar: ${formatRupiah(val.keluar)}"></div>
            </div>
            <div class="chart-label">${label}</div>
          </div>
        `;
      })
      .join("");
  }

  // 5. Bangun Tabel Aktivitas Terkini (5 dokumen terbaru dari Invoice & PO)
  if (elAktivitas) {
    const badgeInvoice = {
      Lunas: "badge-lunas",
      "Belum Dibayar": "badge-belum",
      Draft: "badge-draft",
    };
    const badgePO = {
      Baru: "badge-po",
      Diproses: "badge-proses",
      Ditagihkan: "badge-lunas",
    };

    const gabunganAktivitas = [
      ...db.invoice.map((inv) => ({
        referensi: inv.noInvoice,
        tanggalRaw: inv.tanggalRaw,
        status: inv.status.toUpperCase(),
        badgeClass: badgeInvoice[inv.status] || "badge-belum",
      })),
      ...db.po.map((po) => ({
        referensi: po.noPo,
        tanggalRaw: po.tanggalRaw,
        status: `PO ${po.status.toUpperCase()}`,
        badgeClass: badgePO[po.status] || "badge-po",
      })),
    ]
      .sort((a, b) => b.tanggalRaw.localeCompare(a.tanggalRaw))
      .slice(0, 5);

    elAktivitas.innerHTML = gabunganAktivitas
      .map(
        (item) => `
          <tr>
            <td class="ref-code">${item.referensi}</td>
            <td><span class="badge ${item.badgeClass}">${item.status}</span></td>
          </tr>
        `,
      )
      .join("");
  }
}

// ============================================================================
// 5. MODUL MASTER DATA (KLIEN, VENDOR, LAYANAN)
// ============================================================================

function renderMasterData() {
  const db = getDatabase();

  const tbodyKlien = document.querySelector("#tab-klien tbody");
  if (tbodyKlien) {
    tbodyKlien.innerHTML = db.klien
      .map(
        (item) => `
          <tr data-koleksi="klien" data-id="${item.id}">
            <td class="ref-code">${item.namaPerusahaan}</td>
            <td>${item.namaPic}</td>
            <td>${item.telepon}</td>
            <td>${item.email}</td>
            <td>
              <span class="action-link">Edit</span>
              <span class="action-link text-danger">Hapus</span>
            </td>
          </tr>
        `,
      )
      .join("");
  }

  const tbodyVendor = document.querySelector("#tab-vendor tbody");
  if (tbodyVendor) {
    tbodyVendor.innerHTML = db.vendor
      .map(
        (item) => `
          <tr data-koleksi="vendor" data-id="${item.id}">
            <td class="ref-code">${item.namaVendor}</td>
            <td>${item.kategori}</td>
            <td>${item.pic}</td>
            <td>${item.email}</td>
            <td>
              <span class="action-link">Edit</span>
              <span class="action-link text-danger">Hapus</span>
            </td>
          </tr>
        `,
      )
      .join("");
  }

  const tbodyLayanan = document.querySelector("#tab-layanan tbody");
  if (tbodyLayanan) {
    tbodyLayanan.innerHTML = db.layanan
      .map(
        (item) => `
          <tr data-koleksi="layanan" data-id="${item.id}">
            <td class="ref-code">${item.kode}</td>
            <td>${item.namaLayanan}</td>
            <td>${item.satuan}</td>
            <td>${formatRupiah(item.harga)}</td>
            <td>
              <span class="action-link">Edit</span>
              <span class="action-link text-danger">Hapus</span>
            </td>
          </tr>
        `,
      )
      .join("");
  }
}

function initFormKlien() {
  const form = document.getElementById("form-tambah-klien");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const dataBaru = {
      namaPerusahaan: document
        .getElementById("input-nama-perusahaan")
        .value.trim(),
      namaPic: document.getElementById("input-nama-pic").value.trim(),
      telepon: document.getElementById("input-telepon").value.trim(),
      email: document.getElementById("input-email").value.trim(),
    };

    const db = getDatabase();
    const editId = form.dataset.editId;

    if (editId) {
      const idx = db.klien.findIndex((item) => item.id === editId);
      if (idx !== -1) db.klien[idx] = { id: editId, ...dataBaru };
      delete form.dataset.editId;
      tampilkanToast(`Klien "${dataBaru.namaPerusahaan}" berhasil diperbarui!`);
    } else {
      db.klien.push({ id: buatIdUnik(), ...dataBaru });
      tampilkanToast(
        `Klien "${dataBaru.namaPerusahaan}" berhasil ditambahkan!`,
      );
    }

    saveDatabase(db);
    renderMasterData();
    form.reset();
    tutupModal("modal-klien");
  });
}

function initFormVendor() {
  const form = document.getElementById("form-tambah-vendor");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const dataBaru = {
      namaVendor: document.getElementById("input-nama-vendor").value.trim(),
      kategori: document.getElementById("input-kategori-vendor").value.trim(),
      pic: document.getElementById("input-pic-vendor").value.trim(),
      email: document.getElementById("input-email-vendor").value.trim(),
    };

    const db = getDatabase();
    const editId = form.dataset.editId;

    if (editId) {
      const idx = db.vendor.findIndex((item) => item.id === editId);
      if (idx !== -1) db.vendor[idx] = { id: editId, ...dataBaru };
      delete form.dataset.editId;
      tampilkanToast(`Vendor "${dataBaru.namaVendor}" berhasil diperbarui!`);
    } else {
      db.vendor.push({ id: buatIdUnik(), ...dataBaru });
      tampilkanToast(`Vendor "${dataBaru.namaVendor}" berhasil ditambahkan!`);
    }

    saveDatabase(db);
    renderMasterData();
    form.reset();
    tutupModal("modal-vendor");
  });
}

function initFormLayanan() {
  const form = document.getElementById("form-tambah-layanan");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const dataBaru = {
      kode: document.getElementById("input-kode-layanan").value.trim(),
      namaLayanan: document.getElementById("input-nama-layanan").value.trim(),
      satuan: document.getElementById("input-satuan-layanan").value.trim(),
      harga: Number(document.getElementById("input-harga-layanan").value),
    };

    const db = getDatabase();
    const editId = form.dataset.editId;

    if (editId) {
      const idx = db.layanan.findIndex((item) => item.id === editId);
      if (idx !== -1) db.layanan[idx] = { id: editId, ...dataBaru };
      delete form.dataset.editId;
      tampilkanToast(`Layanan "${dataBaru.namaLayanan}" berhasil diperbarui!`);
    } else {
      db.layanan.push({ id: buatIdUnik(), ...dataBaru });
      tampilkanToast(`Layanan "${dataBaru.namaLayanan}" berhasil ditambahkan!`);
    }

    saveDatabase(db);
    renderMasterData();
    form.reset();
    tutupModal("modal-layanan");
  });
}

function initEditMasterData() {
  document.addEventListener("click", (e) => {
    const isEditLink =
      e.target.classList.contains("action-link") &&
      e.target.textContent.trim() === "Edit";
    if (!isEditLink) return;

    const row = e.target.closest("tr");
    if (!row) return;

    const { koleksi, id } = row.dataset;
    const db = getDatabase();

    if (koleksi === "klien") {
      const item = db.klien.find((k) => k.id === id);
      const form = document.getElementById("form-tambah-klien");
      if (!item || !form) return;

      document.getElementById("input-nama-perusahaan").value =
        item.namaPerusahaan;
      document.getElementById("input-nama-pic").value = item.namaPic;
      document.getElementById("input-telepon").value = item.telepon;
      document.getElementById("input-email").value = item.email;
      form.dataset.editId = item.id;
      bukaModalEdit("modal-klien", "Edit Data Klien");
    } else if (koleksi === "vendor") {
      const item = db.vendor.find((v) => v.id === id);
      const form = document.getElementById("form-tambah-vendor");
      if (!item || !form) return;

      document.getElementById("input-nama-vendor").value = item.namaVendor;
      document.getElementById("input-kategori-vendor").value = item.kategori;
      document.getElementById("input-pic-vendor").value = item.pic;
      document.getElementById("input-email-vendor").value = item.email;
      form.dataset.editId = item.id;
      bukaModalEdit("modal-vendor", "Edit Data Vendor");
    } else if (koleksi === "layanan") {
      const item = db.layanan.find((l) => l.id === id);
      const form = document.getElementById("form-tambah-layanan");
      if (!item || !form) return;

      document.getElementById("input-kode-layanan").value = item.kode;
      document.getElementById("input-nama-layanan").value = item.namaLayanan;
      document.getElementById("input-satuan-layanan").value = item.satuan;
      document.getElementById("input-harga-layanan").value = item.harga;
      form.dataset.editId = item.id;
      bukaModalEdit("modal-layanan", "Edit Data Layanan / Produk");
    }
  });
}

// ============================================================================
// 6. MODUL PENJUALAN (PURCHASE ORDER & INVOICE)
// ============================================================================

function renderPenjualan() {
  const db = getDatabase();

  const tbodyPo = document.querySelector("#tab-po tbody");
  if (tbodyPo) {
    const badgePoMap = {
      Baru: "badge-po",
      Diproses: "badge-proses",
      Ditagihkan: "badge-lunas",
    };

    tbodyPo.innerHTML = db.po
      .map((item) => {
        const badgeClass = badgePoMap[item.status] || "badge-po";
        const tombolInvoice =
          item.status === "Ditagihkan"
            ? ""
            : '<button type="button" class="btn btn-primary btn-sm">Generate Invoice</button>';

        return `
          <tr data-koleksi="po" data-id="${item.id}">
            <td class="code-primary">${item.noPo}</td>
            <td>${formatTanggalID(item.tanggalRaw)}</td>
            <td>${item.klien}</td>
            <td class="ref-code">${formatRupiah(item.nilai)}</td>
            <td><span class="badge ${badgeClass}">${item.status}</span></td>
            <td>
              <span class="action-link">Lihat Detail</span>
              ${tombolInvoice}
            </td>
          </tr>
        `;
      })
      .join("");
  }

  const tbodyInvoice = document.querySelector("#tab-invoice tbody");
  if (tbodyInvoice) {
    const badgeInvMap = {
      "Belum Dibayar": "badge-belum",
      Lunas: "badge-lunas",
      Draft: "badge-draft",
    };

    tbodyInvoice.innerHTML = db.invoice
      .map((item) => {
        const badgeClass = badgeInvMap[item.status] || "badge-belum";
        const aksiKedua =
          item.status === "Lunas"
            ? '<span class="action-link">Unduh PDF</span>'
            : '<span class="action-link text-accent">Edit</span>';

        return `
          <tr data-koleksi="invoice" data-id="${item.id}">
            <td class="code-primary">${item.noInvoice}</td>
            <td>${formatTanggalID(item.tanggalRaw)}</td>
            <td>${item.klien}</td>
            <td class="ref-code">${formatRupiah(item.total)}</td>
            <td><span class="badge ${badgeClass}">${item.status}</span></td>
            <td>
              <span class="action-link">Lihat</span>
              ${aksiKedua}
            </td>
          </tr>
        `;
      })
      .join("");
  }
}

function initFormPO() {
  const form = document.getElementById("form-tambah-po");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const noPo = document.getElementById("input-no-po").value.trim();

    const db = getDatabase();
    db.po.unshift({
      id: buatIdUnik(),
      noPo,
      tanggalRaw: document.getElementById("input-tanggal-po").value,
      klien: document.getElementById("input-klien-po").value.trim(),
      nilai: Number(document.getElementById("input-nilai-po").value),
      status: document.getElementById("input-status-po").value,
    });
    saveDatabase(db);
    renderPenjualan();

    form.reset();
    tutupModal("modal-po");
    tampilkanToast(`PO "${noPo}" berhasil disimpan!`);
  });
}

function initGenerateInvoice() {
  document.addEventListener("click", (e) => {
    const isGenerateBtn =
      e.target.classList.contains("btn-sm") &&
      e.target.textContent.trim() === "Generate Invoice";

    if (!isGenerateBtn) return;

    const rowPo = e.target.closest("tr");
    if (!rowPo) return;

    const db = getDatabase();
    const poTarget = db.po.find((item) => item.id === rowPo.dataset.id);
    if (!poTarget) return;

    if (
      !confirm(
        `Generate Invoice untuk PO "${poTarget.noPo}" (${poTarget.klien}) senilai ${formatRupiah(poTarget.nilai)}?`,
      )
    ) {
      return;
    }

    const tanggalHariIni = getTanggalHariIniISO();
    const [tahun, bulan] = tanggalHariIni.split("-");
    const nomorUrut = String(db.invoice.length + 1).padStart(3, "0");
    const noInvoiceBaru = `INV/${tahun}/${bulan}/${nomorUrut}`;

    // Simpan invoice baru dan ubah status PO di localStorage
    db.invoice.unshift({
      id: buatIdUnik(),
      noInvoice: noInvoiceBaru,
      tanggalRaw: tanggalHariIni,
      klien: poTarget.klien,
      total: poTarget.nilai,
      status: "Belum Dibayar",
    });
    poTarget.status = "Ditagihkan";

    saveDatabase(db);
    renderPenjualan();
    tampilkanToast(
      `Invoice ${noInvoiceBaru} berhasil dibuat! Cek di tab Daftar Invoice.`,
    );
  });
}

function initFormInvoiceManual() {
  const form = document.getElementById("form-tambah-invoice");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const dataBaru = {
      noInvoice: document.getElementById("input-no-invoice").value.trim(),
      tanggalRaw: document.getElementById("input-tanggal-invoice").value,
      klien: document.getElementById("input-klien-invoice").value.trim(),
      total: Number(document.getElementById("input-total-invoice").value),
      status: document.getElementById("input-status-invoice").value,
    };

    const db = getDatabase();
    const editId = form.dataset.editId;

    if (editId) {
      const existing = db.invoice.find((inv) => inv.id === editId);
      if (existing) {
        const baruLunas =
          existing.status !== "Lunas" && dataBaru.status === "Lunas";

        Object.assign(existing, dataBaru);

        // Otomatis catat ke Buku Kas jika status berubah menjadi Lunas
        if (baruLunas) {
          catatPelunasanKeKas(db, existing);
          tampilkanToast(
            `Invoice ${existing.noInvoice} lunas & otomatis masuk ke Buku Kas!`,
          );
        } else {
          tampilkanToast(`Invoice ${existing.noInvoice} berhasil diperbarui!`);
        }
      }
      delete form.dataset.editId;
    } else {
      const invoiceBaru = { id: buatIdUnik(), ...dataBaru };
      db.invoice.unshift(invoiceBaru);

      if (invoiceBaru.status === "Lunas") {
        catatPelunasanKeKas(db, invoiceBaru);
        tampilkanToast(
          `Invoice ${invoiceBaru.noInvoice} (Lunas) tersimpan & dicatat ke Buku Kas!`,
        );
      } else {
        tampilkanToast(`Invoice ${invoiceBaru.noInvoice} berhasil disimpan!`);
      }
    }

    saveDatabase(db);
    renderPenjualan();
    form.reset();
    tutupModal("modal-invoice");
  });
}

function initPenjualanActions() {
  const modalDetail = document.getElementById("modal-detail");
  const detailTitle = document.getElementById("detail-modal-title");
  const detailBody = document.getElementById("detail-modal-body");
  const btnTandaiLunas = document.getElementById("btn-tandai-lunas");

  const badgePoMap = {
    Baru: "badge-po",
    Diproses: "badge-proses",
    Ditagihkan: "badge-lunas",
  };
  const badgeInvMap = {
    "Belum Dibayar": "badge-belum",
    Lunas: "badge-lunas",
    Draft: "badge-draft",
  };

  document.addEventListener("click", (e) => {
    if (!e.target.classList.contains("action-link")) return;

    const row = e.target.closest("tr");
    if (!row) return;

    const { koleksi, id } = row.dataset;
    const aksi = e.target.textContent.trim();
    const db = getDatabase();

    // 1. Lihat Detail PO
    if (koleksi === "po" && aksi === "Lihat Detail" && modalDetail) {
      const po = db.po.find((item) => item.id === id);
      if (!po) return;

      detailTitle.textContent = "Detail Purchase Order (PO)";
      detailBody.innerHTML = `
        <div class="detail-row"><span class="detail-label">Nomor PO</span><span class="detail-value code-primary">${po.noPo}</span></div>
        <div class="detail-row"><span class="detail-label">Tanggal PO</span><span class="detail-value">${formatTanggalID(po.tanggalRaw)}</span></div>
        <div class="detail-row"><span class="detail-label">Klien / Customer</span><span class="detail-value">${po.klien}</span></div>
        <div class="detail-row"><span class="detail-label">Nilai Proyek</span><span class="detail-value">${formatRupiah(po.nilai)}</span></div>
        <div class="detail-row"><span class="detail-label">Status PO</span><span class="badge ${badgePoMap[po.status] || "badge-po"}">${po.status}</span></div>
      `;
      if (btnTandaiLunas) btnTandaiLunas.style.display = "none";
      modalDetail.classList.add("active");
    }

    // 2. Lihat Detail Invoice (sekalian menampilkan tombol cepat Tandai Lunas)
    if (koleksi === "invoice" && aksi === "Lihat" && modalDetail) {
      const inv = db.invoice.find((item) => item.id === id);
      if (!inv) return;

      detailTitle.textContent = "Detail Invoice (Tagihan)";
      detailBody.innerHTML = `
        <div class="detail-row"><span class="detail-label">Nomor Invoice</span><span class="detail-value code-primary">${inv.noInvoice}</span></div>
        <div class="detail-row"><span class="detail-label">Tanggal Invoice</span><span class="detail-value">${formatTanggalID(inv.tanggalRaw)}</span></div>
        <div class="detail-row"><span class="detail-label">Klien / Customer</span><span class="detail-value">${inv.klien}</span></div>
        <div class="detail-row"><span class="detail-label">Total Tagihan</span><span class="detail-value">${formatRupiah(inv.total)}</span></div>
        <div class="detail-row"><span class="detail-label">Status</span><span class="badge ${badgeInvMap[inv.status] || "badge-belum"}">${inv.status}</span></div>
        <div class="detail-row"><span class="detail-label">Penerbit</span><span class="detail-value">${db.pengaturan.companyName}</span></div>
        <div class="detail-row"><span class="detail-label">Rekening Pembayaran</span><span class="detail-value">${db.pengaturan.bankInfo}</span></div>
      `;

      if (btnTandaiLunas) {
        if (inv.status !== "Lunas") {
          btnTandaiLunas.style.display = "inline-block";
          btnTandaiLunas.dataset.id = inv.id;
        } else {
          btnTandaiLunas.style.display = "none";
        }
      }
      modalDetail.classList.add("active");
    }

    // 3. Edit Invoice
    if (koleksi === "invoice" && aksi === "Edit") {
      const inv = db.invoice.find((item) => item.id === id);
      const form = document.getElementById("form-tambah-invoice");
      if (!inv || !form) return;

      document.getElementById("input-no-invoice").value = inv.noInvoice;
      document.getElementById("input-tanggal-invoice").value = inv.tanggalRaw;
      document.getElementById("input-klien-invoice").value = inv.klien;
      document.getElementById("input-total-invoice").value = inv.total;
      document.getElementById("input-status-invoice").value = inv.status;
      form.dataset.editId = inv.id;
      bukaModalEdit("modal-invoice", "Edit Data Invoice");
    }

    // 4. Unduh PDF Invoice (khusus status Lunas)
    if (koleksi === "invoice" && aksi === "Unduh PDF") {
      const inv = db.invoice.find((item) => item.id === id);
      if (inv) tampilkanToast(`Invoice ${inv.noInvoice}.pdf berhasil diunduh!`);
    }
  });

  // Tombol cepat "Tandai Lunas" di dalam modal Detail Invoice
  if (btnTandaiLunas) {
    btnTandaiLunas.addEventListener("click", () => {
      const id = btnTandaiLunas.dataset.id;
      const db = getDatabase();
      const inv = db.invoice.find((item) => item.id === id);
      if (!inv || inv.status === "Lunas") return;

      if (
        !confirm(
          `Tandai Invoice "${inv.noInvoice}" (${formatRupiah(inv.total)}) sebagai LUNAS dan catat ke Buku Kas?`,
        )
      ) {
        return;
      }

      inv.status = "Lunas";
      catatPelunasanKeKas(db, inv);
      saveDatabase(db);
      renderPenjualan();
      tutupModal("modal-detail");
      tampilkanToast(
        `Invoice ${inv.noInvoice} lunas & otomatis masuk ke Buku Kas!`,
      );
    });
  }
}

// ============================================================================
// 7. MODUL KEUANGAN (BUKU KAS & FILTER BULAN DINAMIS)
// ============================================================================

function perbaruiOpsiBulanKas() {
  const filterMonth = document.getElementById("filter-month");
  if (!filterMonth) return;

  const db = getDatabase();
  const pilihanSebelumnya = filterMonth.value;
  const daftarPeriode = new Map();

  db.kas.forEach((item) => {
    const periode = item.tanggalRaw.slice(0, 7); // "YYYY-MM"
    const [tahun, kodeBulan] = periode.split("-");
    if (NAMA_BULAN[kodeBulan]) {
      daftarPeriode.set(periode, `${NAMA_BULAN[kodeBulan]} ${tahun}`);
    }
  });

  const periodeUrut = Array.from(daftarPeriode.entries()).sort((a, b) =>
    b[0].localeCompare(a[0]),
  );

  filterMonth.innerHTML = '<option value="">Semua Bulan</option>';
  periodeUrut.forEach(([nilai, label]) => {
    const option = document.createElement("option");
    option.value = nilai;
    option.textContent = label;
    filterMonth.appendChild(option);
  });

  if (daftarPeriode.has(pilihanSebelumnya)) {
    filterMonth.value = pilihanSebelumnya;
  }
}

function renderKas() {
  const formKas = document.getElementById("form-catat-kas");
  const tbody = document.querySelector(".table-container tbody");
  if (!formKas || !tbody) return;

  const db = getDatabase();
  const filterMonth = document.getElementById("filter-month");
  const bulanDipilih = filterMonth ? filterMonth.value : "";

  const dataTersaring =
    bulanDipilih === ""
      ? db.kas
      : db.kas.filter((item) => item.tanggalRaw.slice(0, 7) === bulanDipilih);

  tbody.innerHTML = dataTersaring
    .map((item) => {
      const isMasuk = item.jenis === "masuk";
      const classNominal = isMasuk ? "amount-in" : "amount-out";
      const nominalFormatted = `${isMasuk ? "+ " : "- "}${formatRupiah(item.nominal)}`;
      const badgeClass = isMasuk ? "badge-lunas" : "badge-belum";
      const labelJenis = isMasuk ? "KAS MASUK" : "KAS KELUAR";

      return `
        <tr data-id="${item.id}">
          <td>${formatTanggalID(item.tanggalRaw)}</td>
          <td>${item.keterangan}</td>
          <td><span class="badge ${badgeClass}">${labelJenis}</span></td>
          <td>${item.kategori}</td>
          <td class="${classNominal}">${nominalFormatted}</td>
        </tr>
      `;
    })
    .join("");
}

function initFormKas() {
  const form = document.getElementById("form-catat-kas");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const jenis = document.getElementById("input-jenis-kas").value;
    const nominal = Number(document.getElementById("input-nominal-kas").value);
    const isMasuk = jenis === "masuk";

    const db = getDatabase();
    db.kas.unshift({
      id: buatIdUnik(),
      tanggalRaw: document.getElementById("input-tanggal-kas").value,
      jenis,
      keterangan: document.getElementById("input-keterangan-kas").value.trim(),
      kategori: document.getElementById("input-kategori-kas").value.trim(),
      nominal,
    });
    saveDatabase(db);

    perbaruiOpsiBulanKas();
    renderKas();

    form.reset();
    tutupModal("modal-kas");
    tampilkanToast(
      `${isMasuk ? "KAS MASUK" : "KAS KELUAR"} (${isMasuk ? "+ " : "- "}${formatRupiah(nominal)}) berhasil dicatat!`,
    );
  });
}

function initFilterBulanKas() {
  const filterMonth = document.getElementById("filter-month");
  if (!filterMonth) return;

  perbaruiOpsiBulanKas();
  renderKas();

  filterMonth.addEventListener("change", renderKas);
}

// ============================================================================
// 8. MODUL PENGATURAN & LAPORAN
// ============================================================================

function initFormPengaturan() {
  const form = document.getElementById("form-pengaturan");
  if (!form) return;

  // Muat profil perusahaan terakhir yang tersimpan di localStorage
  const db = getDatabase();
  document.getElementById("company-name").value = db.pengaturan.companyName;
  document.getElementById("company-address").value =
    db.pengaturan.companyAddress;
  document.getElementById("bank-info").value = db.pengaturan.bankInfo;
  document.getElementById("ppn-rate").value = db.pengaturan.ppnRate;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const currentDb = getDatabase();
    currentDb.pengaturan = {
      companyName: document.getElementById("company-name").value.trim(),
      companyAddress: document.getElementById("company-address").value.trim(),
      bankInfo: document.getElementById("bank-info").value.trim(),
      ppnRate: Number(document.getElementById("ppn-rate").value),
    };
    saveDatabase(currentDb);

    tampilkanToast(
      `Pengaturan "${currentDb.pengaturan.companyName}" berhasil disimpan!`,
    );
  });
}

function initDownloadLaporan() {
  const downloadButtons = document.querySelectorAll(".btn-download");

  downloadButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".report-card");
      const judulLaporan = card
        ? card.querySelector(".report-title").textContent.trim()
        : "Laporan";

      const teksAsli = button.textContent;
      button.disabled = true;
      button.textContent = "Menyiapkan dokumen...";

      setTimeout(() => {
        button.disabled = false;
        button.textContent = teksAsli;
        tampilkanToast(`${judulLaporan} berhasil diunduh!`);
      }, 1200);
    });
  });
}

// ============================================================================
// 9. INISIALISASI APLIKASI
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  // Pastikan database awal sudah terbentuk
  getDatabase();

  // Render data tersimpan sesuai halaman yang sedang dibuka
  renderDashboard();
  renderMasterData();
  renderPenjualan();

  // Aktifkan seluruh interaksi
  initTabs();
  initTableFilter();
  initModals();
  initDeleteRow();

  initFormKlien();
  initFormVendor();
  initFormLayanan();
  initEditMasterData();

  initFormPO();
  initGenerateInvoice();
  initFormInvoiceManual();
  initPenjualanActions();

  initFormKas();
  initFilterBulanKas();

  initFormPengaturan();
  initDownloadLaporan();
});
