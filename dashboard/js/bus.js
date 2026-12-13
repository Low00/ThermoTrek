// Penghubung antar file. Jenis pesan: "status", "event", "sos".
window.TT = {
  pendengar: {},
  on(jenis, fn) { (this.pendengar[jenis] ||= []).push(fn); },
  emit(jenis, data) {
    (this.pendengar[jenis] || []).forEach(fn => {
      try { fn(data); } catch (e) { console.error(e); } // error di satu bagian tidak mematikan yang lain
    });
  }
};
