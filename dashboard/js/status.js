// BAGIAN ABEL: status, angka sensor, SOS
(() => {
  const $ = id => document.getElementById(id);
  const BATAS_BASI = 150000; // status dikirim tiap 60 detik; lewat 150 detik dianggap putus
  const INFO = {
    normal:  ["Normal", "Kondisi aman, pemanas tidak diperlukan."],
    waspada: ["Waspada", "Cek kondisi pendaki. Ajak berhenti, berlindung, dan menghangatkan diri."],
    darurat: ["Darurat", "Segera datangi pendaki dan cari bantuan."]
  };
  let terakhir = 0;

  function tampil(status, judul, pesan) {
    $("status").dataset.status = status;
    $("status-judul").textContent = judul;
    $("status-pesan").textContent = pesan;
    document.querySelectorAll("[data-tingkat]").forEach(li =>
      li.classList.toggle("aktif", li.dataset.tingkat === status));
  }

  TT.on("status", d => {
    let s = String(d.status || "").toLowerCase();
    const pulih = s === "pemulihan";
    if (pulih) s = "waspada";           // pad masih menyala saat pemulihan
    if (s.startsWith("waspada")) s = "waspada"; // waspada1 / waspada2
    if (!INFO[s]) return console.warn("Status tidak dikenal:", d.status);

    terakhir = Date.now();
    tampil(s, pulih ? "Pemulihan" : INFO[s][0],
      pulih ? "Suhu kulit membaik, tetap pantau." : INFO[s][1]);
    $("status-waktu").textContent = "Diperbarui " + new Date().toLocaleTimeString("id-ID");

    ["suhuKulit", "spo2", "bpm", "ketinggian", "levelPad", "baterai"].forEach(k => {
      $(k).textContent = Number.isFinite(d[k]) ? d[k].toLocaleString("id-ID") : "–";
    });
  });

  TT.on("sos", d => {
    const adaLokasi = Number.isFinite(d.lat) && Number.isFinite(d.lon);
    $("sos").hidden = false;
    $("sos-peta").hidden = !adaLokasi;
    if (adaLokasi) $("sos-peta").href = `https://www.google.com/maps?q=${d.lat},${d.lon}`;
    $("sos-detail").textContent = adaLokasi
      ? `Lokasi ${d.lat.toFixed(5)}, ${d.lon.toFixed(5)} (fix GPS: ${d.waktuFix || "tidak diketahui"})`
      : "Lokasi GPS belum tersedia.";
    terakhir = Date.now();
    tampil("darurat", INFO.darurat[0], INFO.darurat[1]);
  });

  $("sos-tutup").onclick = () => { $("sos").hidden = true; };

  setInterval(() => {
    if (terakhir && Date.now() - terakhir > BATAS_BASI)
      tampil("kosong", "Data terputus", "Kondisi terbaru tidak diketahui. Hubungi pendaki.");
  }, 5000);
})();
