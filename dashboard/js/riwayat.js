// BAGIAN FIO: grafik riwayat dari ThingSpeak
// Field: 1 suhuKulit, 2 spo2, 3 bpm, 4 ketinggian, 5 baterai, 6 levelPad, 7 status (0/1/2)
(() => {
  const { channelId, readApiKey } = window.CONFIG.thingspeak;

  async function muatRiwayat() {
    // TODO 1: kalau channelId kosong, pakai data contoh (biar bisa ngoding tanpa alat)
    // TODO 2: fetch(`https://api.thingspeak.com/channels/${channelId}/feeds.json?api_key=${readApiKey}&results=60`)
    //         hasilnya ada di json.feeds -> { created_at, field1, field2, ... } (nilainya string, ubah pakai Number)
    // TODO 3: gambar grafik suhu kulit di #grafik-suhu dan SpO2 di #grafik-spo2 pakai new Chart(...)
    // TODO 4: isi #riwayat-info: waktu update terakhir, atau pesan kalau gagal ambil data
  }

  muatRiwayat();
  setInterval(muatRiwayat, 30000); // TODO: destroy() grafik lama atau pakai chart.update()
})();
