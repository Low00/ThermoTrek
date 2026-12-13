// BAGIAN FIO: grafik riwayat dari ThingSpeak
// Field: 1 suhuKulit, 2 spo2, 3 bpm, 4 ketinggian, 5 baterai, 6 levelPad, 7 status (0/1/2)
(() => {
  const { channelId, readApiKey } = window.CONFIG.thingspeak;
  const infoEl = document.getElementById("riwayat-info");
  const canvasSuhu = document.getElementById("grafik-suhu");
  const canvasSpo2 = document.getElementById("grafik-spo2");

  let chartSuhu = null;
  let chartSpo2 = null;

  // Data contoh jika channelId belum diisi (mode offline/tanpa alat)
  function buatDataContoh() {
    const sekarang = Date.now();
    const contohSuhu = [34.1, 33.8, 33.4, 32.9, 32.2, 31.5, 30.8, 30.1, 29.4, 28.7];
    const contohSpo2 = [98, 97, 96, 96, 95, 94, 92, 90, 87, 84];

    return contohSuhu.map((suhu, idx) => ({
      created_at: new Date(sekarang - (contohSuhu.length - 1 - idx) * 60000).toISOString(),
      field1: String(suhu),
      field2: String(contohSpo2[idx])
    }));
  }

  function renderGrafik(feeds) {
    if (!window.Chart || !canvasSuhu || !canvasSpo2) return;

    const labels = feeds.map(f => {
      const tgl = new Date(f.created_at);
      return isNaN(tgl.getTime())
        ? "-"
        : tgl.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false });
    });

    const dataSuhu = feeds.map(f => (f.field1 !== null && f.field1 !== "" ? Number(f.field1) : null));
    const dataSpo2 = feeds.map(f => (f.field2 !== null && f.field2 !== "" ? Number(f.field2) : null));

    // TODO 3 & update: pakai chart.update() jika sudah ada, atau new Chart() jika pertama kali
    if (chartSuhu) {
      chartSuhu.data.labels = labels;
      chartSuhu.data.datasets[0].data = dataSuhu;
      chartSuhu.update();
    } else {
      chartSuhu = new Chart(canvasSuhu, {
        type: "line",
        data: {
          labels,
          datasets: [{
            label: "Suhu Kulit (°C)",
            data: dataSuhu,
            borderColor: "#f97316",
            backgroundColor: "rgba(249, 115, 22, 0.15)",
            borderWidth: 2,
            tension: 0.3,
            fill: true,
            spanGaps: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          scales: {
            y: { suggestedMin: 25, suggestedMax: 38 }
          }
        }
      });
    }

    if (chartSpo2) {
      chartSpo2.data.labels = labels;
      chartSpo2.data.datasets[0].data = dataSpo2;
      chartSpo2.update();
    } else {
      chartSpo2 = new Chart(canvasSpo2, {
        type: "line",
        data: {
          labels,
          datasets: [{
            label: "SpO2 (%)",
            data: dataSpo2,
            borderColor: "#0ea5e9",
            backgroundColor: "rgba(14, 165, 233, 0.15)",
            borderWidth: 2,
            tension: 0.3,
            fill: true,
            spanGaps: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          scales: {
            y: { suggestedMin: 80, suggestedMax: 100 }
          }
        }
      });
    }
  }

  async function muatRiwayat() {
    try {
      // TODO 1: kalau channelId kosong, pakai data contoh (biar bisa ngoding tanpa alat)
      if (!channelId) {
        const feedsContoh = buatDataContoh();
        renderGrafik(feedsContoh);
        if (infoEl) {
          infoEl.textContent = "Menampilkan data contoh (Channel ID ThingSpeak belum diisi)";
        }
        return;
      }

      // TODO 2: fetch data dari ThingSpeak
      const url = `https://api.thingspeak.com/channels/${encodeURIComponent(channelId)}/feeds.json?api_key=${encodeURIComponent(readApiKey || "")}&results=60`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const json = await res.json();
      const feeds = Array.isArray(json.feeds) ? json.feeds : [];

      if (feeds.length === 0) {
        if (infoEl) infoEl.textContent = "Belum ada data riwayat di ThingSpeak.";
        return;
      }

      renderGrafik(feeds);

      // TODO 4: isi #riwayat-info waktu update terakhir
      const waktuTerakhir = new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      });
      if (infoEl) {
        infoEl.textContent = `Riwayat diperbarui pukul ${waktuTerakhir} (${feeds.length} titik data)`;
      }
    } catch (err) {
      console.error("Gagal memuat riwayat ThingSpeak:", err);
      if (infoEl) {
        infoEl.textContent = "Gagal mengambil data riwayat dari ThingSpeak.";
      }
    }
  }

  muatRiwayat();
  setInterval(muatRiwayat, 30000);
})();