// Salin file ini jadi config.js lalu isi. config.js JANGAN di-commit.
window.CONFIG = {
  demo: true,                    // false kalau sudah pakai data asli
  deviceId: "rompi01",
  mqtt: {
    url: "wss://CLUSTER-KAMU.s1.eu.hivemq.cloud:8884/mqtt", // wss = MQTT lewat TLS
    username: "dashboard",       // pakai akun khusus yang hanya boleh subscribe
    password: ""
  },
  thingspeak: {
    channelId: "",
    readApiKey: ""               // Read API Key, BUKAN Write API Key
  }
};
