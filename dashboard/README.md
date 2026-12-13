# ThermoTrek - Dasbor pendamping

HTML/CSS/JS biasa, tanpa build. Buka `index.html` (atau pakai Live Server).
Setelah clone: salin `config.example.js` menjadi `config.js`.

## Pembagian tugas
| Siapa | File | Isi | Status |
|---|---|---|---|
| Abel | js/status.js, js/mqtt.js, js/bus.js, index.html, style.css | 3 status, angka sensor, SOS, MQTT TLS, mode demo | Jadi |
| Fio | js/riwayat.js, js/log.js | Grafik ThingSpeak, catatan kejadian | TODO |

## Format data dari ESP32 (samakan dengan yang ngoding alat)
`thermotrek/rompi01/status`
```json
{"status":"waspada","suhuKulit":30.8,"spo2":92,"bpm":96,"ketinggian":2630,"levelPad":40,"baterai":81}
```
`thermotrek/rompi01/event`
```json
{"pesan":"Status berubah menjadi waspada","waktu":"2026-12-13T21:00:00+07:00"}
```
`thermotrek/rompi01/sos`
```json
{"lat":-7.9425,"lon":112.953,"waktuFix":"21:00:05"}
```
Angka dikirim sebagai number, bukan string. ESP32 pakai port 8883, dasbor pakai WSS 8884.

ThingSpeak: field1 suhuKulit, field2 spo2, field3 bpm, field4 ketinggian,
field5 baterai, field6 levelPad, field7 status (0 normal, 1 waspada, 2 darurat).
Lokasi tidak dikirim ke ThingSpeak.

## Catatan
- Jangan pakai broker publik untuk data asli (suhu, SpO2, lokasi bisa dibaca siapa saja).
- config.js terbaca oleh siapa pun yang membuka dasbor, jadi jalankan lokal dan jangan di-hosting dengan kredensial asli.
