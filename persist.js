/* PERSISTENCIA: copia automática de todos los datos de la app (claves esm_* y esmayanson_*) en IndexedDB.
   - Cada vez que algo se guarda (nuevo diagnóstico, combos, barra de edición, configuración, usuarios) se refleja en IndexedDB.
   - Si el navegador borra el almacenamiento rápido (localStorage), al abrir la app se restauran los datos desde IndexedDB.
   - Pide al navegador que marque el almacenamiento como "persistente" para que no lo limpie por falta de espacio.
   Límite: si la persona borra "datos del sitio / cookies" el navegador elimina también IndexedDB. Para eso existe Menú > Respaldo. */
(function () {
    if (window.ESM_persist || !window.indexedDB) return;
    const DB = "esm_persist", ST = "kv", MARCA = "esm_idb_marca";
    const L = window.localStorage, set0 = Storage.prototype.setItem, rem0 = Storage.prototype.removeItem;
    const mia = k => /^(esm_|esmayanson_)/.test(k);
    let db = null, listo = false, cola = {}, t = null;

    function abrir() {
        return new Promise((ok, no) => {
            const r = indexedDB.open(DB, 1);
            r.onupgradeneeded = () => r.result.createObjectStore(ST);
            r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
        });
    }
    function leerTodo() {
        return new Promise(ok => {
            const out = {}, q = db.transaction(ST).objectStore(ST).openCursor();
            q.onsuccess = e => { const c = e.target.result; if (c) { out[c.key] = c.value; c.continue(); } else ok(out); };
            q.onerror = () => ok(out);
        });
    }
    function volcar() {
        if (!db || !listo) return;
        const lote = cola; cola = {};
        const tx = db.transaction(ST, "readwrite"), s = tx.objectStore(ST);
        Object.entries(lote).forEach(([k, v]) => v === null ? s.delete(k) : s.put(v, k));
    }
    function anotar(k, v) { if (!mia(k)) return; cola[k] = v; if (listo) { clearTimeout(t); t = setTimeout(volcar, 300); } }

    Storage.prototype.setItem = function (k, v) { set0.call(this, k, v); if (this === L) anotar(k, String(v)); };
    Storage.prototype.removeItem = function (k) { rem0.call(this, k); if (this === L) anotar(k, null); };

    function guardarTodo() {
        return new Promise(ok => {
            const tx = db.transaction(ST, "readwrite"), s = tx.objectStore(ST);
            s.clear();
            for (let i = 0; i < L.length; i++) { const k = L.key(i); if (mia(k)) s.put(L.getItem(k), k); }
            tx.oncomplete = ok; tx.onerror = ok;
        });
    }

    abrir().then(d => { db = d; return leerTodo(); }).then(todo => {
        const hay = Object.keys(todo).length > 0;
        if (hay && !L.getItem(MARCA) && !sessionStorage.getItem("esm_rest")) {
            /* localStorage vacío pero IndexedDB conserva los datos: se restauran y se recarga una sola vez. */
            Object.entries(todo).forEach(([k, v]) => set0.call(L, k, v));
            sessionStorage.setItem("esm_rest", "1"); sessionStorage.setItem("esm_rest_msg", "1");
            location.reload(); return;
        }
        set0.call(L, MARCA, new Date().toISOString());
        return guardarTodo().then(() => { cola = {}; listo = true; });
    }).catch(() => {});

    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    window.ESM_persist = { respaldoAhora: () => guardarTodo() };

    document.addEventListener("DOMContentLoaded", () => setTimeout(() => {
        if (sessionStorage.getItem("esm_rest_msg") && window.showToast) { sessionStorage.removeItem("esm_rest_msg"); showToast("Datos restaurados desde la base de datos del navegador ✔"); }
    }, 1500));
})();
