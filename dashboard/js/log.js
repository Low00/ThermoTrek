// BAGIAN FIO: daftar kejadian
(() => {
  const daftar = document.getElementById("log");
  let adaKejadian = false;

  function formatJam(waktuISO) {
    const tgl = waktuISO ? new Date(waktuISO) : new Date();
    const valid = !isNaN(tgl.getTime()) ? tgl : new Date();
    return valid.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
  }

  function tambahBaris(teks, waktuISO, isSOS = false) {
    if (!daftar) return;

    // TODO 1: hapus tulisan "Belum ada kejadian" saat kejadian pertama masuk
    if (!adaKejadian) {
      daftar.textContent = "";
      adaKejadian = true;
    }

    // TODO 2: tambah <li> di paling atas berisi jam + pesan (pakai textContent, jangan innerHTML)
    const li = document.createElement("li");
    li.textContent = `${formatJam(waktuISO)} — ${teks}`;
    if (isSOS) li.classList.add("log-sos");
    daftar.prepend(li);

    // TODO 3: simpan maksimal 20 baris
    while (daftar.children.length > 20) {
      daftar.removeChild(daftar.lastElementChild);
    }
  }

  TT.on("event", d => {
    // d = { pesan: "...", waktu: "ISO string" }
    const pesan = d?.pesan || "Kejadian tidak diketahui";
    tambahBaris(pesan, d?.waktu, false);
  });

  // TODO 4: catat juga SOS lewat TT.on("sos", ...)
  TT.on("sos", d => {
    // d = { lat: -7.94250, lon: 112.95300, waktuFix: "..." }
    const adaLokasi = Number.isFinite(d?.lat) && Number.isFinite(d?.lon);
    const infoLokasi = adaLokasi
      ? `Lokasi ${d.lat.toFixed(5)}, ${d.lon.toFixed(5)}`
      : "Lokasi GPS belum tersedia";
    tambahBaris(`🚨 SOS DARURAT! (${infoLokasi})`, d?.waktu, true);
  });
})();