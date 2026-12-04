// ============================================================================
// 1. FUNGSI PEMBANTU (HELPERS)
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

// ============================================================================
// 2. KOMPONEN GLOBAL (TAB, PENCARIAN, MODAL, HAPUS BARIS)
// ============================================================================

function initTabs() {
  const tabButtons = document.querySelectorAll(".tab");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      button.classList.add("active");
      const targetContent = document.getElementById(button.dataset.target);
      if (targetContent) targetContent.classList.add("active");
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

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetModal = document.getElementById(trigger.dataset.modal);
      if (!targetModal) return;

      const tipeKas = trigger.dataset.tipe;
      if (tipeKas) {
        const selectJenis = document.getElementById("input-jenis-kas");
        const modalTitle = targetModal.querySelector(".modal-title");

        if (selectJenis) selectJenis.value = tipeKas;
        if (modalTitle) {
          modalTitle.textContent =
            tipeKas === "masuk"
              ? "Catat Kas Masuk (Pemasukan)"
              : "Catat Kas Keluar (Pengeluaran)";
        }
      }

      targetModal.classList.add("active");
    });
  });

  modalOverlays.forEach((overlay) => {
    const closeBtn = overlay.querySelector(".modal-close");
    const cancelBtn = overlay.querySelector(".btn-cancel");
    const closeOverlay = () => overlay.classList.remove("active");

    if (closeBtn) closeBtn.addEventListener("click", closeOverlay);
    if (cancelBtn) cancelBtn.addEventListener("click", closeOverlay);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeOverlay();
    });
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
    if (confirm(`Yakin ingin menghapus data "${namaData}"?`)) {
      row.remove();
      tampilkanToast(`Data "${namaData}" berhasil dihapus!`);
    }
  });
}

// ============================================================================
// 3. MODUL MASTER DATA (KLIEN, VENDOR, LAYANAN)
// ============================================================================

function initFormKlien() {
  const form = document.getElementById("form-tambah-klien");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const namaPerusahaan = document.getElementById("input-nama-perusahaan").value.trim();
    const namaPic = document.getElementById("input-nama-pic").value.trim();
    const telepon = document.getElementById("input-telepon").value.trim();
    const email = document.getElementById("input-email").value.trim();

    const tbody = document.querySelector("#tab-klien tbody");
    if (tbody) {
      tbody.insertAdjacentHTML(
        "beforeend",
        `
          <tr>
            <td class="ref-code">${namaPerusahaan}</td>
            <td>${namaPic}</td>
            <td>${telepon}</td>
            <td>${email}</td>
            <td>
              <span class="action-link">Edit</span>
              <span class="action-link text-danger">Hapus</span>
            </td>
          </tr>
        `
      );
    }

    form.reset();
    tutupModal("modal-klien");
    tampilkanToast(`Klien "${namaPerusahaan}" berhasil ditambahkan!`);
  });
}

function initFormVendor() {
  const form = document.getElementById("form-tambah-vendor");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const namaVendor = document.getElementById("input-nama-vendor").value.trim();
    const kategori = document.getElementById("input-kategori-vendor").value.trim();
    const pic = document.getElementById("input-pic-vendor").value.trim();
    const email = document.getElementById("input-email-vendor").value.trim();

    const tbody = document.querySelector("#tab-vendor tbody");
    if (tbody) {
      tbody.insertAdjacentHTML(
        "beforeend",
        `
          <tr>
            <td class="ref-code">${namaVendor}</td>
            <td>${kategori}</td>
            <td>${pic}</td>
            <td>${email}</td>
            <td>
              <span class="action-link">Edit</span>
              <span class="action-link text-danger">Hapus</span>
            </td>
          </tr>
        `
      );
    }

    form.reset();
    tutupModal("modal-vendor");
    tampilkanToast(`Vendor "${namaVendor}" berhasil ditambahkan!`);
  });
}

function initFormLayanan() {
  const form = document.getElementById("form-tambah-layanan");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const kode = document.getElementById("input-kode-layanan").value.trim();
    const namaLayanan = document.getElementById("input-nama-layanan").value.trim();
    const satuan = document.getElementById("input-satuan-layanan").value.trim();
    const hargaRupiah = formatRupiah(document.getElementById("input-harga-layanan").value);

    const tbody = document.querySelector("#tab-layanan tbody");
    if (tbody) {
      tbody.insertAdjacentHTML(
        "beforeend",
        `
          <tr>
            <td class="ref-code">${kode}</td>
            <td>${namaLayanan}</td>
            <td>${satuan}</td>
            <td>${hargaRupiah}</td>
            <td>
              <span class="action-link">Edit</span>
              <span class="action-link text-danger">Hapus</span>
            </td>
          </tr>
        `
      );
    }

    form.reset();
    tutupModal("modal-layanan");
    tampilkanToast(`Layanan "${namaLayanan}" berhasil ditambahkan!`);
  });
}

// ============================================================================
// 4. MODUL PENJUALAN (PURCHASE ORDER & INVOICE)
// ============================================================================

function initFormPO() {
  const form = document.getElementById("form-tambah-po");
  if (!form) return;

  const badgeMap = {
    Baru: "badge-po",
    Diproses: "badge-proses",
    Ditagihkan: "badge-lunas",
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const noPo = document.getElementById("input-no-po").value.trim();
    const tanggal = formatTanggalID(document.getElementById("input-tanggal-po").value);
    const klien = document.getElementById("input-klien-po").value.trim();
    const nilaiRupiah = formatRupiah(document.getElementById("input-nilai-po").value);
    const statusPo = document.getElementById("input-status-po").value;

    const badgeClass = badgeMap[statusPo] || "badge-po";
    const tombolInvoice =
      statusPo === "Ditagihkan"
        ? ""
        : '<button type="button" class="btn btn-primary btn-sm">Generate Invoice</button>';

    const tbody = document.querySelector("#tab-po tbody");
    if (tbody) {
      tbody.insertAdjacentHTML(
        "afterbegin",
        `
          <tr>
            <td class="code-primary">${noPo}</td>
            <td>${tanggal}</td>
            <td>${klien}</td>
            <td class="ref-code">${nilaiRupiah}</td>
            <td><span class="badge ${badgeClass}">${statusPo}</span></td>
            <td>
              <span class="action-link">Lihat Detail</span>
              ${tombolInvoice}
            </td>
          </tr>
        `
      );
    }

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
    const tbodyInvoice = document.querySelector("#tab-invoice tbody");
    if (!rowPo || !tbodyInvoice) return;

    const cells = rowPo.querySelectorAll("td");
    const noPo = cells[0].textContent.trim();
    const klien = cells[2].textContent.trim();
    const nilaiTagihan = cells[3].textContent.trim();

    if (!confirm(`Generate Invoice untuk PO "${noPo}" (${klien}) senilai ${nilaiTagihan}?`)) {
      return;
    }

    const hariIni = new Date();
    const tahun = hariIni.getFullYear();
    const bulan = String(hariIni.getMonth() + 1).padStart(2, "0");
    const nomorUrut = String(tbodyInvoice.querySelectorAll("tr").length + 1).padStart(3, "0");
    const noInvoiceBaru = `INV/${tahun}/${bulan}/${nomorUrut}`;

    tbodyInvoice.insertAdjacentHTML(
      "afterbegin",
      `
        <tr>
          <td class="code-primary">${noInvoiceBaru}</td>
          <td>${formatTanggalID(hariIni)}</td>
          <td>${klien}</td>
          <td class="ref-code">${nilaiTagihan}</td>
          <td><span class="badge badge-belum">Belum Dibayar</span></td>
          <td>
            <span class="action-link">Lihat</span>
            <span class="action-link text-accent">Edit</span>
          </td>
        </tr>
      `
    );

    const badgePo = rowPo.querySelector(".badge");
    if (badgePo) {
      badgePo.classList.remove("badge-po", "badge-proses");
      badgePo.classList.add("badge-lunas");
      badgePo.textContent = "Ditagihkan";
    }

    e.target.remove();
    tampilkanToast(`Invoice ${noInvoiceBaru} berhasil dibuat! Cek di tab Daftar Invoice.`);
  });
}

function initFormInvoiceManual() {
  const form = document.getElementById("form-tambah-invoice");
  if (!form) return;

  const badgeMap = {
    "Belum Dibayar": "badge-belum",
    Lunas: "badge-lunas",
    Draft: "badge-draft",
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const noInvoice = document.getElementById("input-no-invoice").value.trim();
    const tanggal = formatTanggalID(document.getElementById("input-tanggal-invoice").value);
    const klien = document.getElementById("input-klien-invoice").value.trim();
    const totalRupiah = formatRupiah(document.getElementById("input-total-invoice").value);
    const statusInvoice = document.getElementById("input-status-invoice").value;

    const badgeClass = badgeMap[statusInvoice] || "badge-belum";
    const aksiKedua =
      statusInvoice === "Lunas"
        ? '<span class="action-link">Unduh PDF</span>'
        : '<span class="action-link text-accent">Edit</span>';

    const tbody = document.querySelector("#tab-invoice tbody");
    if (tbody) {
      tbody.insertAdjacentHTML(
        "afterbegin",
        `
          <tr>
            <td class="code-primary">${noInvoice}</td>
            <td>${tanggal}</td>
            <td>${klien}</td>
            <td class="ref-code">${totalRupiah}</td>
            <td><span class="badge ${badgeClass}">${statusInvoice}</span></td>
            <td>
              <span class="action-link">Lihat</span>
              ${aksiKedua}
            </td>
          </tr>
        `
      );
    }

    form.reset();
    tutupModal("modal-invoice");
    tampilkanToast(`Invoice ${noInvoice} berhasil disimpan!`);
  });
}

// ============================================================================
// 5. MODUL KEUANGAN (CATAT KAS & FILTER BULAN)
// ============================================================================

function initFormKas() {
  const form = document.getElementById("form-catat-kas");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const tanggal = formatTanggalID(document.getElementById("input-tanggal-kas").value);
    const isMasuk = document.getElementById("input-jenis-kas").value === "masuk";
    const keterangan = document.getElementById("input-keterangan-kas").value.trim();
    const kategori = document.getElementById("input-kategori-kas").value.trim();
    const nominalAngka = document.getElementById("input-nominal-kas").value;

    const classNominal = isMasuk ? "amount-in" : "amount-out";
    const nominalFormatted = `${isMasuk ? "+ " : "- "}${formatRupiah(nominalAngka)}`;
    const badgeClass = isMasuk ? "badge-lunas" : "badge-belum";
    const labelJenis = isMasuk ? "KAS MASUK" : "KAS KELUAR";

    const tbody = document.querySelector(".table-container tbody");
    if (tbody) {
      tbody.insertAdjacentHTML(
        "afterbegin",
        `
          <tr>
            <td>${tanggal}</td>
            <td>${keterangan}</td>
            <td><span class="badge ${badgeClass}">${labelJenis}</span></td>
            <td>${kategori}</td>
            <td class="${classNominal}">${nominalFormatted}</td>
          </tr>
        `
      );

      const filterMonth = document.getElementById("filter-month");
      if (filterMonth) filterMonth.dispatchEvent(new Event("change"));
    }

    form.reset();
    tutupModal("modal-kas");
    tampilkanToast(`${labelJenis} (${nominalFormatted}) berhasil dicatat!`);
  });
}

function initFilterBulanKas() {
  const filterMonth = document.getElementById("filter-month");
  if (!filterMonth) return;

  const petaBulan = {
    "01": "jan",
    "02": "feb",
    "03": "mar",
    "04": "apr",
    "05": "mei",
    "06": "jun",
    "07": "jul",
    "08": "agu",
    "09": "sep",
    "10": "okt",
    "11": "nov",
    "12": "des",
  };

  filterMonth.addEventListener("change", () => {
    const nilaiBulan = filterMonth.value;
    const rowsKas = document.querySelectorAll(".table-container tbody tr");

    let targetTeks = "";
    if (nilaiBulan !== "") {
      const [tahun, kodeBulan] = nilaiBulan.split("-");
      targetTeks = `${petaBulan[kodeBulan]} ${tahun}`;
    }

    rowsKas.forEach((row) => {
      const teksTanggal = row.querySelector("td").textContent.toLowerCase();
      const cocokBulan =
        targetTeks === "" ||
        teksTanggal.includes(targetTeks) ||
        (targetTeks.startsWith("agu") &&
          teksTanggal.includes(targetTeks.replace("agu", "ags")));

      row.style.display = cocokBulan ? "" : "none";
    });
  });
}

// ============================================================================
// 6. MODUL PENGATURAN & LAPORAN
// ============================================================================

function initFormPengaturan() {
  const form = document.getElementById("form-pengaturan");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const namaPerusahaan = document.getElementById("company-name").value.trim();
    tampilkanToast(`Pengaturan "${namaPerusahaan}" berhasil disimpan!`);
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
// 7. INISIALISASI APLIKASI
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  initTableFilter();
  initModals();
  initDeleteRow();

  initFormKlien();
  initFormVendor();
  initFormLayanan();

  initFormPO();
  initGenerateInvoice();
  initFormInvoiceManual();

  initFormKas();
  initFilterBulanKas();

  initFormPengaturan();
  initDownloadLaporan();
});