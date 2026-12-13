// BAGIAN FIO: daftar kejadian
(() => {
  const daftar = document.getElementById("log");

  TT.on("event", d => {
    // d = { pesan: "...", waktu: "ISO string" }
    // TODO 1: hapus tulisan "Belum ada kejadian" saat kejadian pertama masuk
    // TODO 2: tambah <li> di paling atas berisi jam + pesan (pakai textContent, jangan innerHTML)
    // TODO 3: simpan maksimal 20 baris
  });

  // TODO 4: catat juga SOS lewat TT.on("sos", ...)
})();
