/* LOGIN: puerta de acceso local (no es seguridad real: los archivos son legibles). Guarda usuarios y registro de accesos en este dispositivo. */
(function () {
    function sha256(ascii) {
        const rr = (v, a) => (v >>> a) | (v << (32 - a)), mp = Math.pow, mw = mp(2, 32), words = [], bl = ascii.length * 8;
        let hash = [], k = [], pc = 0, result = ""; const isC = {};
        for (let c = 2; pc < 64; c++) if (!isC[c]) { for (let i = 0; i < 313; i += c) isC[i] = c; hash[pc] = (mp(c, .5) * mw) | 0; k[pc++] = (mp(c, 1 / 3) * mw) | 0; }
        ascii += "\x80"; while (ascii.length % 64 - 56) ascii += "\x00";
        for (let i = 0; i < ascii.length; i++) words[i >> 2] |= ascii.charCodeAt(i) << ((3 - i) % 4) * 8;
        words[words.length] = (bl / mw) | 0; words[words.length] = bl;
        for (let j = 0; j < words.length;) {
            const w = words.slice(j, j += 16), oh = hash; hash = hash.slice(0, 8);
            for (let i = 0; i < 64; i++) {
                const w15 = w[i - 15], w2 = w[i - 2], a = hash[0], e = hash[4];
                const t1 = hash[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & hash[5]) ^ (~e & hash[6])) + k[i] + (w[i] = i < 16 ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
                const t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
                hash = [(t1 + t2) | 0].concat(hash); hash[4] = (hash[4] + t1) | 0;
            }
            for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oh[i]) | 0;
        }
        for (let i = 0; i < 8; i++) for (let j = 3; j + 1; j--) { const b = (hash[i] >> (j * 8)) & 255; result += (b < 16 ? 0 : "") + b.toString(16); }
        return result;
    }
    const J = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
    const hashear = (u, p) => sha256(unescape(encodeURIComponent("esm$" + u.toLowerCase() + "$" + p)));
    function usuarios() {
        let u = J("esm_usuarios", []);
        if (!u.length) { u = [{ u: "esmayanson", nombre: "Esmayanson", rol: "maestro", h: "45a742704e78be10d9b2052d138dcb02b81ce2bc2c21ea7a48833a5fbf86ac4c", activo: true }]; localStorage.setItem("esm_usuarios", JSON.stringify(u)); }
        return u;
    }
    function log(u, ok, ev) {
        const l = J("esm_accesos", []); l.push({ u, ok, ev, t: new Date().toISOString() });
        localStorage.setItem("esm_accesos", JSON.stringify(l.slice(-200)));
    }
    const sesion = () => { try { return JSON.parse(sessionStorage.getItem("esm_sesion")); } catch (e) { return null; } };
    window.ESM = { sesion, usuarios, log, J, hashear, sha256 };
    /* CIERRE POR INACTIVIDAD: la sesión se cierra sola tras 1 hora sin usar la app. */
    const LIMITE = 60 * 60 * 1000, ss = sessionStorage;
    const vencida = () => { const a = +ss.getItem("esm_act") || 0; return a > 0 && Date.now() - a > LIMITE; };
    function cerrarPorInactividad() {
        const s = sesion(); if (s) log(s.u, true, "sesión cerrada por 1 hora de inactividad");
        ss.removeItem("esm_sesion"); ss.removeItem("esm_act"); location.reload();
    }
    function vigilar() {
        let ult = 0; const marca = () => { const n = Date.now(); if (n - ult > 5000) { ult = n; ss.setItem("esm_act", String(n)); } };
        ss.setItem("esm_act", String(Date.now()));
        ["pointerdown", "keydown", "input", "touchstart", "wheel", "scroll"].forEach(e => addEventListener(e, marca, { passive: true, capture: true }));
        setInterval(() => { if (vencida()) cerrarPorInactividad(); }, 30000);
        document.addEventListener("visibilitychange", () => { if (!document.hidden && vencida()) cerrarPorInactividad(); });
    }
    if (sesion() && vencida()) { log(sesion().u, true, "sesión cerrada por 1 hora de inactividad"); ss.removeItem("esm_sesion"); ss.removeItem("esm_act"); }
    if (sesion()) { vigilar(); return; }
    const o = document.createElement("div");
    o.id = "esm-login";
    o.innerHTML = `<form><img src="logo.png" alt=""><h2>Esmayanson SonoReport</h2><p>Inicia sesión para continuar</p>
        <input id="lg-u" placeholder="Usuario" autocomplete="username" autocapitalize="none"><input id="lg-p" type="password" placeholder="Contraseña" autocomplete="current-password">
        <div id="lg-e"></div><button type="submit">Entrar</button></form>`;
    document.body.appendChild(o);
    o.querySelector("form").onsubmit = ev => {
        ev.preventDefault();
        const u = o.querySelector("#lg-u").value.trim(), p = o.querySelector("#lg-p").value;
        const f = usuarios().find(x => x.u.toLowerCase() === u.toLowerCase() && x.activo !== false && x.h === hashear(u, p));
        if (!f) { log(u || "(vacío)", false, "intento fallido"); o.querySelector("#lg-e").textContent = "Usuario o contraseña incorrectos"; return; }
        sessionStorage.setItem("esm_sesion", JSON.stringify({ u: f.u, nombre: f.nombre, rol: f.rol }));
        log(f.u, true, "inicio de sesión"); o.remove(); vigilar();
        if (window.ESM_alEntrar) ESM_alEntrar();
    };
})();
