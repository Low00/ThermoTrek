// BAGIAN ABEL: koneksi MQTT (TLS) + mode demo
(() => {
  const info = document.getElementById("koneksi");
  const { demo, deviceId, mqtt: cfg } = window.CONFIG;

  if (demo) {
    info.textContent = "Mode demo (data palsu)";
    const contoh = [
      { status: "normal",  suhuKulit: 33.4, spo2: 96, bpm: 82,  ketinggian: 2410, levelPad: 0,  baterai: 87 },
      { status: "waspada", suhuKulit: 30.8, spo2: 92, bpm: 96,  ketinggian: 2630, levelPad: 40, baterai: 81 },
      { status: "darurat", suhuKulit: 28.7, spo2: 84, bpm: 112, ketinggian: 2780, levelPad: 80, baterai: 74 }
    ];
    let i = 0;
    const kirim = () => {
      const d = contoh[i++ % contoh.length];
      TT.emit("status", d);
      TT.emit("event", { pesan: "Status berubah menjadi " + d.status, waktu: new Date().toISOString() });
      if (d.status === "darurat")
        TT.emit("sos", { lat: -7.94250, lon: 112.95300, waktuFix: "data demo" });
      else document.getElementById("sos").hidden = true; // reset hanya untuk demo
    };
    kirim();
    setInterval(kirim, 6000);
    return;
  }

  if (!window.mqtt) { info.textContent = "Library MQTT gagal dimuat"; return; }

  const dasar = `thermotrek/${deviceId}/`;
  const client = window.mqtt.connect(cfg.url, {
    username: cfg.username, password: cfg.password, reconnectPeriod: 3000
  });
  client.on("connect", () => {
    info.textContent = "Tersambung (TLS)";
    client.subscribe(["status", "event", "sos"].map(t => dasar + t), { qos: 1 }, err => {
      if (err) info.textContent = "Gagal subscribe";
    });
  });
  client.on("reconnect", () => info.textContent = "Menyambung ulang…");
  client.on("close",     () => info.textContent = "Koneksi terputus");
  client.on("error",     e => console.error(e));
  client.on("message", (topik, isi) => {
    try { TT.emit(topik.slice(dasar.length), JSON.parse(isi.toString())); }
    catch { console.warn("Payload bukan JSON:", topik, isi.toString()); }
  });
})();
