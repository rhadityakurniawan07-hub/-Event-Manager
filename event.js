const prompt = require("prompt-sync")();

const eventManager = {
  events: [],
  nextId: 1,

  tambahEvent() {
    console.log("\n--- TAMBAH EVENT BARU ---");
    const nama = prompt("Nama event: ");
    const kategori = prompt("Kategori: ");
    const tanggal = prompt("Tanggal (contoh: 2026-09-10): ");
    const lokasi = prompt("Lokasi: ");

    if (!nama || !kategori || !tanggal || !lokasi) {
      console.log("Semua data wajib diisi!");
      return;
    }

    const eventBaru = {
      id: this.nextId,
      nama: nama,
      kategori: kategori,
      tanggal: tanggal,
      lokasi: lokasi,
    };

    this.events.push(eventBaru);
    this.nextId++;

    console.log("Event berhasil ditambahkan!");
  },

  lihatEvent() {
    console.log("\n===== DAFTAR EVENT =====");

    if (this.events.length === 0) {
      console.log("Belum ada event.");
      return;
    }

    for (let ev of this.events) {
      console.log(
        "[ID: " + ev.id + "] " + ev.nama + " | Kategori: " + ev.kategori + " | Tanggal: " + ev.tanggal + " | Lokasi: " + ev.lokasi
      );
    }
  },

  cariEvent() {
    console.log("\n--- CARI EVENT ---");
    const keyword = prompt("Masukkan kata kunci (nama/kategori/lokasi): ").toLowerCase();

    const hasil = [];
    for (let ev of this.events) {
      if (
        ev.nama.toLowerCase().includes(keyword) ||
        ev.kategori.toLowerCase().includes(keyword) ||
        ev.lokasi.toLowerCase().includes(keyword)
      ) {
        hasil.push(ev);
      }
    }

    if (hasil.length === 0) {
      console.log("Event tidak ditemukan.");
      return;
    }

    console.log("Ditemukan " + hasil.length + " event:");
    for (let ev of hasil) {
      console.log(
        "[ID: " + ev.id + "] " + ev.nama + " | Kategori: " + ev.kategori + " | Tanggal: " + ev.tanggal + " | Lokasi: " + ev.lokasi
      );
    }
  },

  hapusEvent() {
    console.log("\n--- HAPUS EVENT ---");
    const id = Number(prompt("Masukkan ID event: "));

    for (let i = 0; i < this.events.length; i++) {
      if (this.events[i].id === id) {
        this.events.splice(i, 1);
        console.log("Event berhasil dihapus!");
        return;
      }
    }

    console.log("Event tidak ditemukan.");
  },

  lihatStatistik() {
    console.log("\n--- STATISTIK EVENT ---");
    console.log("Total Event Terdaftar:", this.events.length);

    const kategoriCount = {};
    for (let ev of this.events) {
      if (kategoriCount[ev.kategori]) {
        kategoriCount[ev.kategori]++;
      } else {
        kategoriCount[ev.kategori] = 1;
      }
    }

    console.log("Jumlah per Kategori:");
    for (let kategori in kategoriCount) {
      console.log(" - " + kategori + ": " + kategoriCount[kategori]);
    }
  },
};

let berjalan = true;

while (berjalan) {
  console.log("\n==============================");
  console.log("       EVENT MANAGER");
  console.log("==============================");
  console.log("1. Tambah Event");
  console.log("2. Lihat Event");
  console.log("3. Cari Event");
  console.log("4. Hapus Event");
  console.log("5. Lihat Statistik");
  console.log("6. Keluar");

  const pilihan = prompt("Pilih menu: ");

  if (pilihan === "1") {
    eventManager.tambahEvent();
  } else if (pilihan === "2") {
    eventManager.lihatEvent();
  } else if (pilihan === "3") {
    eventManager.cariEvent();
  } else if (pilihan === "4") {
    eventManager.hapusEvent();
  } else if (pilihan === "5") {
    eventManager.lihatStatistik();
  } else if (pilihan === "6") {
    berjalan = false;
    console.log("Program selesai.");
  } else {
    console.log("Menu tidak tersedia.");
  }
}