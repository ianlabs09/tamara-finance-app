document.addEventListener('DOMContentLoaded', function() {

    // // 1. LOGIKA PERPINDAHAN TAB (Master Data & Penjualan)
    const tabButtons = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(function(button) {
        button.addEventListener('click', function () {
            tabButtons.forEach(function (btn) {
                btn.classList.remove('active');
            })
            tabContents.forEach(function (content) {
                content.classList.remove('active')
            })
            button.classList.add('active');
            const targetId = button.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);

            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // 2. LOGIKA LIVE SEARCH & FILTER STATUS TABEL
    const actionBars = document.querySelectorAll('.action-bar');

    actionBars.forEach(function (bar) {
        const searchInput = bar.querySelector('.search-input');
        const filterSelect = bar.querySelector('.filter-select');

        // Cari wadah pembungkus terdekat agar filter tidak merusak tabel di tab lain
        const container = bar.closest('.tab-content') || bar.closest('.content-area');
        if (!container) return;

        function filterTable() {
            const tableRows = container.querySelectorAll('tbody tr');
            const keyword = searchInput ? searchInput.value.toLowerCase().trim() : '';
            const selectedStatus = (filterSelect && filterSelect.id !== 'filter-month')
                ? filterSelect.value.toLowerCase()
                : '';

            tableRows.forEach(function (row) {
                const rowText = row.textContent.toLowerCase();
                const badge = row.querySelector('.badge');
                const badgeText = badge ? badge.textContent.toLowerCase() : '';

                const matchKeyword = rowText.includes(keyword);
                const matchStatus = selectedStatus === '' || badgeText.includes(selectedStatus);

                if (matchKeyword && matchStatus) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        }
        if (searchInput) {
            searchInput.addEventListener('input', filterTable);
        }
        if (filterSelect && filterSelect.id !== 'filter-month') {
            filterSelect.addEventListener('change', filterTable);
        }
    });
    // 3. LOGIKA MODAL POP-UP & SIMULASI TAMBAH DATA KLIEN
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modalOverlays = document.querySelectorAll('.modal-overlay');

    modalTriggers.forEach(function (trigger) {
        trigger.addEventListener('click', function () {
            const modalId = trigger.getAttribute('data-modal');
            const targetModal = document.getElementById(modalId);
            if (targetModal) {
                const tipeKas = trigger.getAttribute('data-tipe');
                if (tipeKas) {
                    const selectJenis = document.getElementById('input-jenis-kas');
                    const modalTitle =  targetModal.querySelector('.modal-title');

                    if (selectJenis) {
                        selectJenis.value = tipeKas;
                    }

                    if (modalTitle) {
                        modalTitle.textContent = (tipeKas === 'masuk')
                        ? 'Catat Kas Masuk (Pemasukan)'
                        : 'Catat Kas Keluar (Pengeluaran)';
                    }
                } 
                targetModal.classList.add('active');
            }
        });
    });

    modalOverlays.forEach(function (overlay) {
        const closeBtn = overlay.querySelector('.modal-close');
        const cancelBtn = overlay.querySelector('.btn-cancel');

        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                overlay.classList.remove('active');
            });
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', function () {
                overlay.classList.remove('active');
            });
        }

        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });

    const formKlien = document.getElementById('form-tambah-klien');
    if (formKlien) {
        formKlien.addEventListener('submit', function (e) {
            e.preventDefault();

            const namaPerusahaan = document.getElementById('input-nama-perusahaan').value.trim();
            const namaPic = document.getElementById('input-nama-pic').value.trim();
            const telepon = document.getElementById('input-telepon').value.trim();
            const email = document.getElementById('input-email').value.trim();

            const tbodyKlien = document.querySelector('#tab-klien tbody');
            if (tbodyKlien) {
                const newRow = `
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
                `;
                tbodyKlien.insertAdjacentHTML('beforeend', newRow);
            }

            formKlien.reset();
            const modalKlien = document.getElementById('modal-klien');
            if (modalKlien) {
                modalKlien.classList.remove('active');
            }
        });
    }

    // 4. LOGIKA HAPUS BARIS TABEL (Event Delegation)
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('action-link') && e.target.classList.contains('text-danger')) {
            const row = e.target.closest('tr');
            if (!row) return;

            const namaData = row.querySelector('td').textContent;
            const konfirmasi = confirm(`Yakin ingin menghapus data "${namaData}"?`);

            if (konfirmasi) {
                row.remove();
            }
        }
    });

    // 5. LOGIKA TAMBAH DATA PO BARU (Modul Penjualan)
    const formPo = document.getElementById('form-tambah-po');
    if (formPo) {
        formPo.addEventListener('submit', function (e) {
            e.preventDefault();

            const noPo = document.getElementById('input-no-po').value.trim();
            const tanggalRaw = document.getElementById('input-tanggal-po').value;
            const klien = document.getElementById('input-klien-po').value.trim();
            const nilaiAngka = Number(document.getElementById('input-nilai-po').value);
            const statusPo = document.getElementById('input-status-po').value;

            // Format tanggal dari YYYY-MM-DD menjadi format Indonesia (misal: 02 Des 2026)
            const tanggalObj = new Date(tanggalRaw + 'T00:00:00');
            const tanggalFormatted = tanggalObj.toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            });

            // Format angka mentah menjadi format ribuan Rupiah (misal: Rp 15.000.000)
            const nilaiRupiah = 'Rp ' + nilaiAngka.toLocaleString('id-ID');

            // Tentukan warna badge & ketersediaan tombol Generate Invoice sesuai status
            let badgeClass = 'badge-po';
            let tombolInvoice = '<button type="button" class="btn btn-primary btn-sm">Generate Invoice</button>';

            if (statusPo === 'Diproses') {
                badgeClass = 'badge-proses';
            } else if (statusPo === 'Ditagihkan') {
                badgeClass = 'badge-lunas';
                tombolInvoice = '';
            }

            const tbodyPo = document.querySelector('#tab-po tbody');
            if (tbodyPo) {
                const newRow = `
                    <tr>
                        <td class="code-primary">${noPo}</td>
                        <td>${tanggalFormatted}</td>
                        <td>${klien}</td>
                        <td class="ref-code">${nilaiRupiah}</td>
                        <td><span class="badge ${badgeClass}">${statusPo}</span></td>
                        <td>
                            <span class="action-link">Lihat Detail</span>
                            ${tombolInvoice}
                        </td>
                    </tr>
                `;
                tbodyPo.insertAdjacentHTML('afterbegin', newRow);
            }

            formPo.reset();
            const modalPo = document.getElementById('modal-po');
            if (modalPo) {
                modalPo.classList.remove('active');
            }
        });
    }

    // =========================================================================
    // 6. LOGIKA GENERATE INVOICE OTOMATIS DARI PO (Event Delegation)
    // =========================================================================

    // Pasang pendengar klik di document agar tombol Generate Invoice pada PO lama
    // maupun PO baru hasil input modal sama-sama langsung berfungsi.
    document.addEventListener('click', function (e) {

        // Cek apakah elemen yang diklik punya class 'btn-sm' DAN teksnya persis "Generate Invoice".
        if (e.target.classList.contains('btn-sm') && e.target.textContent.trim() === 'Generate Invoice') {

            // Cari baris tabel (<tr>) induk dari tombol yang diklik.
            const rowPo = e.target.closest('tr');
            if (!rowPo) return;

            // Ambil semua kolom (<td>) di baris PO tersebut dalam bentuk daftar berindeks (mulai dari 0):
            // cells[0] = No. PO | cells[1] = Tanggal | cells[2] = Klien | cells[3] = Nilai Proyek
            const cells = rowPo.querySelectorAll('td');
            const noPo = cells[0].textContent.trim();
            const klien = cells[2].textContent.trim();
            const nilaiTagihan = cells[3].textContent.trim();

            // Tampilkan pop-up konfirmasi. Jika user klik Cancel (!konfirmasi), hentikan proses.
            const konfirmasi = confirm(`Generate Invoice untuk PO "${noPo}" (${klien}) senilai ${nilaiTagihan}?`);
            if (!konfirmasi) return;

            // Cari <tbody> milik Tab Daftar Invoice (#tab-invoice).
            const tbodyInvoice = document.querySelector('#tab-invoice tbody');
            if (!tbodyInvoice) return;

            // Siapkan tanggal hari ini untuk nomor invoice otomatis dan kolom tanggal invoice.
            const hariIni = new Date();
            const tahun = hariIni.getFullYear();

            // getMonth() dimulai dari 0 (Januari = 0), jadi ditambah 1.
            // padStart(2, '0') melengkapi angka 1 digit jadi 2 digit (misal: "9" -> "09").
            const bulan = String(hariIni.getMonth() + 1).padStart(2, '0');

            // Hitung jumlah baris invoice yang sudah ada lalu tambah 1, format 3 digit (misal: "004").
            const nomorUrut = String(tbodyInvoice.querySelectorAll('tr').length + 1).padStart(3, '0');

            // Gabungkan menjadi format resmi nomor invoice (misal: INV/2026/12/004).
            const noInvoiceBaru = `INV/${tahun}/${bulan}/${nomorUrut}`;

            // Format tanggal hari ini ke gaya Indonesia (misal: 03 Des 2026).
            const tanggalInvoice = hariIni.toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            });

            // Rakit 1 baris baru untuk tabel Daftar Invoice dengan status awal "Belum Dibayar".
            const newInvoiceRow = `
                <tr>
                    <td class="code-primary">${noInvoiceBaru}</td>
                    <td>${tanggalInvoice}</td>
                    <td>${klien}</td>
                    <td class="ref-code">${nilaiTagihan}</td>
                    <td><span class="badge badge-belum">Belum Dibayar</span></td>
                    <td>
                        <span class="action-link">Lihat</span>
                        <span class="action-link text-accent">Edit</span>
                    </td>
                </tr>
            `;

            // Sisipkan invoice baru di urutan paling atas pada Tab Daftar Invoice.
            tbodyInvoice.insertAdjacentHTML('afterbegin', newInvoiceRow);

            // Ubah kapsul status (badge) pada baris PO asal menjadi hijau "Ditagihkan".
            const badgePo = rowPo.querySelector('.badge');
            if (badgePo) {
                badgePo.classList.remove('badge-po', 'badge-proses');
                badgePo.classList.add('badge-lunas');
                badgePo.textContent = 'Ditagihkan';
            }

            // Hapus tombol "Generate Invoice" dari baris PO tersebut agar tidak bisa ditagihkan dua kali.
            e.target.remove();

            // Beri tahu admin bahwa invoice sudah masuk ke Tab Daftar Invoice.
            alert(`Invoice ${noInvoiceBaru} berhasil dibuat! Cek di tab Daftar Invoice.`);
        }
    });


    // =========================================================================
    // 7. LOGIKA CATAT KAS MASUK & KAS KELUAR (Modul Keuangan)
    // =========================================================================

    // Cari form modal kas; blok if ini memastikan kode hanya berjalan di halaman keuangan.html.
    const formKas = document.getElementById('form-catat-kas');
    if (formKas) {
        formKas.addEventListener('submit', function (e) {

            // Cegah halaman reload agar baris mutasi kas baru tidak hilang.
            e.preventDefault();

            // Ambil semua isian pengguna dari kotak input modal.
            const tanggalRaw = document.getElementById('input-tanggal-kas').value;
            const jenisKas = document.getElementById('input-jenis-kas').value; // bernilai 'masuk' atau 'keluar'
            const keterangan = document.getElementById('input-keterangan-kas').value.trim();
            const kategori = document.getElementById('input-kategori-kas').value.trim();
            const nominalAngka = Number(document.getElementById('input-nominal-kas').value);

            // Format tanggal dari YYYY-MM-DD menjadi format Indonesia (misal: 03 Des 2026).
            const tanggalObj = new Date(tanggalRaw + 'T00:00:00');
            const tanggalFormatted = tanggalObj.toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            });

            // Cek apakah ini kas masuk (bernilai true jika 'masuk', false jika 'keluar').
            const isMasuk = (jenisKas === 'masuk');

            // Tentukan class warna nominal (hijau amount-in / merah amount-out), tanda +/-, dan badge.
            const classNominal = isMasuk ? 'amount-in' : 'amount-out';
            const tandaNominal = isMasuk ? '+ Rp ' : '- Rp ';
            const nominalFormatted = tandaNominal + nominalAngka.toLocaleString('id-ID');
            const badgeClass = isMasuk ? 'badge-lunas' : 'badge-belum';
            const labelJenis = isMasuk ? 'KAS MASUK' : 'KAS KELUAR';

            // Cari <tbody> tabel mutasi di halaman Modul Keuangan.
            const tbodyKas = document.querySelector('.table-container tbody');
            if (tbodyKas) {
                // Rakit 1 baris mutasi baru.
                // PENTING: Sesuaikan urutan <td> di bawah dengan urutan <th> pada file keuangan.html kamu.
                const newKasRow = `
                    <tr>
                        <td>${tanggalFormatted}</td>
                        <td>${keterangan}</td>
                        <td><span class="badge ${badgeClass}">${labelJenis}</span></td>
                        <td>${kategori}</td>
                        <td class="${classNominal}">${nominalFormatted}</td>
                    </tr>
                `;

                // Sisipkan transaksi kas terbaru di urutan paling atas tabel.
                tbodyKas.insertAdjacentHTML('afterbegin', newKasRow);
            }

            // Kosongkan kembali form input dan tutup modal kas.
            formKas.reset();
            const modalKas = document.getElementById('modal-kas');
            if (modalKas) {
                modalKas.classList.remove('active');
            }
        });
    }

    // =========================================================================
    // 8. FUNGSI PEMBANTU: TOAST NOTIFIKASI (Bisa Dipakai Ulang di Semua Halaman)
    // =========================================================================

    function tampilkanToast(pesan) {
        // Cek apakah elemen toast sudah pernah dibuat di <body>, jika belum buat baru.
        let toast = document.querySelector('.toast-notification');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast-notification';
            document.body.appendChild(toast);
        }

        // Isi teks notifikasi lalu tambahkan class 'show' agar muncul dengan animasi naik.
        toast.textContent = pesan;
        toast.classList.add('show');

        // Gunakan setTimeout untuk otomatis menyembunyikan toast setelah 3 detik (3000 milidetik).
        setTimeout(function () {
            toast.classList.remove('show');
        }, 3000);
    }


    // =========================================================================
    // 9. LOGIKA TAMBAH DATA VENDOR & LAYANAN (Master Data)
    // =========================================================================

    // --- A. Form Tambah Vendor ---
    const formVendor = document.getElementById('form-tambah-vendor');
    if (formVendor) {
        formVendor.addEventListener('submit', function (e) {
            e.preventDefault(); // Cegah reload halaman

            // Ambil semua nilai input dari modal vendor
            const namaVendor = document.getElementById('input-nama-vendor').value.trim();
            const kategori = document.getElementById('input-kategori-vendor').value.trim();
            const pic = document.getElementById('input-pic-vendor').value.trim();
            const email = document.getElementById('input-email-vendor').value.trim();

            // Sisipkan baris baru di paling bawah tabel Vendor (#tab-vendor tbody)
            const tbodyVendor = document.querySelector('#tab-vendor tbody');
            if (tbodyVendor) {
                const newVendorRow = `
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
                `;
                tbodyVendor.insertAdjacentHTML('beforeend', newVendorRow);
            }

            // Kosongkan form, tutup modal, dan tampilkan toast sukses
            formVendor.reset();
            const modalVendor = document.getElementById('modal-vendor');
            if (modalVendor) modalVendor.classList.remove('active');
            tampilkanToast(`Vendor "${namaVendor}" berhasil ditambahkan!`);
        });
    }

    // --- B. Form Tambah Layanan / Produk ---
    const formLayanan = document.getElementById('form-tambah-layanan');
    if (formLayanan) {
        formLayanan.addEventListener('submit', function (e) {
            e.preventDefault();

            const kode = document.getElementById('input-kode-layanan').value.trim();
            const namaLayanan = document.getElementById('input-nama-layanan').value.trim();
            const satuan = document.getElementById('input-satuan-layanan').value.trim();

            // Ubah string angka input menjadi Number agar bisa diformat ke ribuan Rupiah
            const hargaAngka = Number(document.getElementById('input-harga-layanan').value);
            const hargaRupiah = 'Rp ' + hargaAngka.toLocaleString('id-ID');

            // Sisipkan baris baru di paling bawah tabel Layanan (#tab-layanan tbody)
            const tbodyLayanan = document.querySelector('#tab-layanan tbody');
            if (tbodyLayanan) {
                const newLayananRow = `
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
                `;
                tbodyLayanan.insertAdjacentHTML('beforeend', newLayananRow);
            }

            formLayanan.reset();
            const modalLayanan = document.getElementById('modal-layanan');
            if (modalLayanan) modalLayanan.classList.remove('active');
            tampilkanToast(`Layanan "${namaLayanan}" berhasil ditambahkan!`);
        });
    }


    // =========================================================================
    // 10. LOGIKA BUAT INVOICE MANUAL (Modul Penjualan)
    // =========================================================================

    const formInvoice = document.getElementById('form-tambah-invoice');
    if (formInvoice) {
        formInvoice.addEventListener('submit', function (e) {
            e.preventDefault();

            const noInvoice = document.getElementById('input-no-invoice').value.trim();
            const tanggalRaw = document.getElementById('input-tanggal-invoice').value;
            const klien = document.getElementById('input-klien-invoice').value.trim();
            const totalAngka = Number(document.getElementById('input-total-invoice').value);
            const statusInvoice = document.getElementById('input-status-invoice').value;

            // Format tanggal YYYY-MM-DD menjadi gaya Indonesia (misal: 03 Des 2026)
            const tanggalObj = new Date(tanggalRaw + 'T00:00:00');
            const tanggalFormatted = tanggalObj.toLocaleDateString('id-ID', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            });

            // Format angka mentah menjadi format Rupiah
            const totalRupiah = 'Rp ' + totalAngka.toLocaleString('id-ID');

            // Tentukan warna badge & aksi sesuai status (jika Lunas tampilkan Unduh PDF, selain itu Edit)
            let badgeClass = 'badge-belum';
            let aksiKedua = '<span class="action-link text-accent">Edit</span>';

            if (statusInvoice === 'Lunas') {
                badgeClass = 'badge-lunas';
                aksiKedua = '<span class="action-link">Unduh PDF</span>';
            } else if (statusInvoice === 'Draft') {
                badgeClass = 'badge-draft';
            }

            // Sisipkan invoice baru di urutan PALING ATAS tabel Daftar Invoice (#tab-invoice tbody)
            const tbodyInvoice = document.querySelector('#tab-invoice tbody');
            if (tbodyInvoice) {
                const newInvoiceRow = `
                    <tr>
                        <td class="code-primary">${noInvoice}</td>
                        <td>${tanggalFormatted}</td>
                        <td>${klien}</td>
                        <td class="ref-code">${totalRupiah}</td>
                        <td><span class="badge ${badgeClass}">${statusInvoice}</span></td>
                        <td>
                            <span class="action-link">Lihat</span>
                            ${aksiKedua}
                        </td>
                    </tr>
                `;
                tbodyInvoice.insertAdjacentHTML('afterbegin', newInvoiceRow);
            }

            formInvoice.reset();
            const modalInvoice = document.getElementById('modal-invoice');
            if (modalInvoice) modalInvoice.classList.remove('active');
            tampilkanToast(`Invoice ${noInvoice} berhasil disimpan!`);
        });
    }


    // =========================================================================
    // 11. LOGIKA FILTER BULAN BUKU KAS (Modul Keuangan)
    // =========================================================================

    const filterMonth = document.getElementById('filter-month');
    if (filterMonth) {
        // Kamus konversi angka bulan ('01'..'12') ke singkatan bulan bahasa Indonesia di tabel
        const petaBulan = {
            '01': 'jan', '02': 'feb', '03': 'mar', '04': 'apr',
            '05': 'mei', '06': 'jun', '07': 'jul', '08': 'agu',
            '09': 'sep', '10': 'okt', '11': 'nov', '12': 'des'
        };

        filterMonth.addEventListener('change', function () {
            const nilaiBulan = filterMonth.value; // Contoh: "2026-10" atau "" (Semua Bulan)
            const rowsKas = document.querySelectorAll('.table-container tbody tr');

            // Pisahkan "2026-10" pada tanda '-' menjadi array ['2026', '10']
            // lalu rakit jadi potongan teks yang cocok dengan kolom Tanggal, misal: "okt 2026"
            let targetTeks = '';
            if (nilaiBulan !== '') {
                const [tahun, kodeBulan] = nilaiBulan.split('-');
                targetTeks = `${petaBulan[kodeBulan]} ${tahun}`;
            }

            // Periksa kolom pertama (Tanggal) pada setiap baris tabel mutasi kas
            rowsKas.forEach(function (row) {
                const teksTanggal = row.querySelector('td').textContent.toLowerCase();

                // Tampilkan baris jika memilih "Semua Bulan" ATAU teks tanggal mengandung bulan yang dipilih
                // Catatan khusus Agustus: dukung baik penulisan "agu" maupun "ags"
                const cocokBulan = (targetTeks === '')
                    || teksTanggal.includes(targetTeks)
                    || (targetTeks.startsWith('agu') && teksTanggal.includes(targetTeks.replace('agu', 'ags')));

                row.style.display = cocokBulan ? '' : 'none';
            });
        });
    }


    // =========================================================================
    // 12. LOGIKA NOTIFIKASI SIMPAN PENGATURAN (Halaman Pengaturan)
    // =========================================================================

    const formPengaturan = document.getElementById('form-pengaturan');
    if (formPengaturan) {
        formPengaturan.addEventListener('submit', function (e) {
            // Cegah halaman reload agar nilai yang baru diubah tetap tampil di kotak input
            e.preventDefault();

            // Ambil nama perusahaan untuk dimasukkan ke pesan notifikasi
            const namaPerusahaan = document.getElementById('company-name').value.trim();

            // Munculkan toast hijau melayang di pojok kanan bawah selama 3 detik
            tampilkanToast(`Pengaturan "${namaPerusahaan}" berhasil disimpan!`);
        });
    }
});