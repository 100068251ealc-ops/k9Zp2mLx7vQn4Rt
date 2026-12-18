/* ANDY IA: asistente guiado (árboles de decisión, sin internet). Icono flotante movible, chat amable con Volver e Inicio.
   Los árboles están en datos/andy/*.js (lista en js/config.js > andyDatos). */
(function () {
    const $ = id => document.getElementById(id);
    const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
    const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
    const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
    const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    window.ANDY = window.ANDY || {}; window.registrarAndy = t => { ANDY[t.id] = t; };
    let st = { tema: null, nodo: null, pts: 0, set: {}, pasos: [] }, listo = false;
    const nombre = () => { const u = ((ESM.sesion() || {}).u || "").trim(); return u ? u[0].toUpperCase() + u.slice(1) : "doctor"; };
    const T = () => ANDY[st.tema], N = () => T().nodos[st.nodo];
    const tpl = s => String(s).replace(/\{(\w+)\}/g, (m, k) => st.set[k] !== undefined ? st.set[k] : m);
    const FR = ["¡Perfecto! ", "¡Muy bien! ", "Anotado 📝 ", "¡Genial! ", "Vamos bien 💙 "];

    function ir(k) {
        let n = T().nodos[k];
        while (n && !n.p && !n.dx && !n.calc && n.ir) { if (n.pts) st.pts += n.pts; if (n.set) Object.assign(st.set, n.set); k = n.ir; n = T().nodos[k]; }
        if (n && n.calc) k = (n.calc.find(x => st.pts <= x[0]) || n.calc[n.calc.length - 1])[1];
        st.nodo = k;
    }
    function cargar(cb) {
        if (listo || window.ESM_UNICO) { listo = true; return cb(); }
        const l = (window.CONFIG && CONFIG.andyDatos) || []; let i = 0;
        const k = ((window.CONFIG && CONFIG.andyCatalogos) || []).map(n => "catalogo_" + n), z = l.concat(k);
        (function s() { if (i >= z.length) { listo = true; return cb(); } const e = document.createElement("script"); e.src = "arbol_" + z[i++] + ".js"; e.onload = s; e.onerror = s; document.head.appendChild(e); })();
    }
    const burbuja = (h, yo) => el("div", "andy-b " + (yo ? "yo" : "a"), h);
    const btn = (txt, cls, fn) => { const b = el("button", cls, txt); b.type = "button"; b.onclick = fn; return b; };
    function empezar(id) { st = { tema: id, nodo: null, pts: 0, set: {}, pasos: [] }; ir("inicio"); render(); }
    function inicio() { if (window.AndyPanel) AndyPanel.reset(); st = { tema: null, nodo: null, pts: 0, set: {}, pasos: [] }; render(); }
    function volver() { if (window.AndyPanel && AndyPanel.activo()) { AndyPanel.volver(); return render(); } if (!st.pasos.length) return inicio(); const p = st.pasos.pop(); st.nodo = p.nodo; st.pts = p.pts; st.set = p.set; render(); }
    function elegir(txt, fn) { st.pasos.push({ nodo: st.nodo, txt, pts: st.pts, set: Object.assign({}, st.set) }); fn(); render(); }

    function render() {
        const b = $("andy-body"); if (!b) return; b.innerHTML = "";
        $("andy-volver").style.visibility = (st.tema || (window.AndyPanel && AndyPanel.activo())) ? "visible" : "hidden";
        if (window.AndyPanel && AndyPanel.activo()) return AndyPanel.render(b);
        if (!st.tema) return home(b);
        const t = T();
        b.append(burbuja(`<b>${esc(t.icono || "")} ${esc(t.titulo)}</b>`));
        st.pasos.forEach((p, i) => b.append(burbuja((i ? FR[i % FR.length] : "") + esc(tpl(t.nodos[p.nodo].p || "")) ), burbuja(esc(p.txt), true)));
        const n = N(); n.dx ? resultado(b, n) : pregunta(b, n);
        b.scrollTop = b.scrollHeight;
    }
    function home(b) {
        b.append(burbuja(`¡Hola, <b>${esc(nombre())}</b>! 💙 Soy <b>Andy</b>. Elige una sección o cuéntame tu duda y la resolvemos paso a paso.`));
        if (window.AndyPanel) b.append(AndyPanel.cards(), el("div", "andy-g", "💬 Modo guiado (chat)"));
        const q = el("input", "andy-q"); q.placeholder = "Busca tu duda (ej. coloide, FIGO, quiste)…";
        const l = el("div", "andy-temas"); b.append(q, l);
        const pintar = () => {
            const f = norm(q.value); l.innerHTML = ""; let ult = null;
            Object.values(ANDY).filter(t => !f || norm(t.titulo + " " + (t.claves || "") + " " + (t.area || "")).includes(f)).forEach(t => {
                if (t.area !== ult) { l.append(el("div", "andy-g", esc(t.area || "Otros"))); ult = t.area; }
                l.append(btn(`${t.icono || "•"} ${esc(t.titulo)}`, "andy-op", () => empezar(t.id)));
            });
            if (!l.children.length) l.append(burbuja("Todavía no encontré ese tema 🙈 Pronto lo aprendo."));
        };
        q.oninput = pintar; pintar();
    }
    function figura(n) {
        const w = el("div", "andy-svg", (T().svgs || {})[n.svg] || "");
        if (n.res !== undefined) w.querySelectorAll(`[data-n="${n.res}"]`).forEach(x => x.classList.add("on"));
        return w;
    }
    function pregunta(b, n) {
        b.append(burbuja((st.pasos.length ? FR[st.pasos.length % FR.length] : "") + esc(tpl(n.p)) + (n.ayuda ? `<div class="andy-ay">${esc(n.ayuda)}</div>` : "")));
        if (n.svg) b.append(figura(n));
        const o = el("div", "andy-ops");
        n.ops.forEach(op => o.append(btn(esc(op.t), "andy-op", () => elegir(op.t, () => { if (op.pts) st.pts += op.pts; if (op.set) Object.assign(st.set, op.set); ir(op.ir); }))));
        if (n.sig) o.append(btn("No estoy segura 🤔", "andy-op ns", () => elegir("No estoy segura", () => ir(n.sig))));
        b.append(o);
    }
    function resultado(b, n) {
        const resp = st.pasos.map(p => p.txt).filter(x => x !== "No estoy segura");
        let h = `<div class="andy-dx">💡 Compatible con: <b>${esc(n.dx)}</b></div><p>${esc(n.txt || "")}</p>`;
        if (n.crit) h += `<b>Criterios que lo apoyan</b><ul>${n.crit.map(c => `<li>${esc(c)}</li>`).join("")}</ul>`;
        if (n.dif) h += `<b>Para diferenciarlo de…</b><ul>${n.dif.map(c => `<li>${esc(c)}</li>`).join("")}</ul>`;
        if (resp.length) h += `<div class="andy-res">Lo que me contaste: ${esc(resp.join(" · "))}</div>`;
        h += `<div class="andy-nota">Soy un apoyo, ${esc(nombre())}: la decisión final es tuya 💙</div>`;
        b.append(burbuja(h));
        if (n.svg) b.append(figura(n));
        const o = el("div", "andy-ops");
        if (n.aplicar) o.append(btn("✅ Usar en el informe", "andy-op pri", () => aplicar(n.aplicar)));
        o.append(btn("⬅ Volver", "andy-op", volver), btn("🏠 Inicio", "andy-op", inicio)); b.append(o);
    }
    function aplicar(a) {
        const lista = [].concat(a.est || currentStudyId), est = lista.includes(currentStudyId) ? currentStudyId : lista[0];
        if (!sonoDB[est]) return showToast("Ese estudio no está disponible");
        if (est !== currentStudyId) loadStudyModule(est);
        const mod = sonoDB[est];
        if (a.les) {
            const gid = tpl(a.les[0]), g = (mod.lesiones || []).find(x => x.id === gid);
            if (!g) return showToast("No hay un grupo de lesiones para esto en " + mod.title);
            const ex = a.les[2] || {};
            (activeSelections["les:" + gid] = activeSelections["les:" + gid] || []).push({ t: tpl(a.les[1]), l: tpl(ex.l || ""), u: tpl(ex.u || ""), m: "", c: "" });
        }
        if (a.sel) { const f = mod.findings.find(x => x.id === a.sel.id); if (f) activeSelections[f.id] = a.sel.op; }
        if (a.hall) { const id = typeof a.hall === "string" ? tpl(a.hall) : tpl(a.hall[est] || ""); if (id && mod.findings.some(x => x.id === id)) activeSelections[id] = true; else if (!a.les && !a.sel) return showToast("Este hallazgo no está en " + mod.title); }
        renderFindingsUI(); compileReportText(); st = { tema: null, nodo: null, pts: 0, set: {}, pasos: [] }; if (window.AndyPanel) AndyPanel.reset(); cerrar(); showToast("Listo, " + nombre() + " ✅ lo agregué al informe");
    }
    function abrir() { $("andy-panel").classList.add("on"); $("andy-fab").style.display = "none"; if (!listo) { $("andy-body").innerHTML = "<div class=\"andy-b a\">Un momento, preparando mis catálogos… 💙</div>"; } cargar(render); }
    function cerrar() { const p = $("andy-panel"); if (p) p.classList.remove("on"); const f = $("andy-fab"); if (f) f.style.display = ""; }
    function pos(x, y) { const f = $("andy-fab"); f.style.left = Math.max(4, Math.min(innerWidth - 58, x)) + "px"; f.style.top = Math.max(4, Math.min(innerHeight - 58, y)) + "px"; }
    function construir() {
        if ($("andy-fab")) return;
        const f = el("button", "andy-fab", "A<i>✨</i>"); f.id = "andy-fab"; f.type = "button"; f.title = "ANDY";
        const p = el("div"); p.id = "andy-panel";
        p.innerHTML = `<div class="andy-h"><div class="andy-av">A</div><div class="andy-t"><b>ANDY</b><small>Asistente sonográfico · sin IA</small></div><span class="andy-bt"><button type="button" id="andy-volver" title="Volver">⬅</button><button type="button" id="andy-inicio" title="Inicio">🏠</button><button type="button" id="andy-x" title="Cerrar">✕</button></span></div><div id="andy-body"></div>`;
        document.body.append(f, p);
        $("andy-volver").onclick = volver; $("andy-inicio").onclick = inicio; $("andy-x").onclick = cerrar;
        let d = null;
        f.addEventListener("pointerdown", e => { d = { x: e.clientX, y: e.clientY, l: f.offsetLeft, t: f.offsetTop, mv: false }; try { f.setPointerCapture(e.pointerId); } catch (x) {} });
        f.addEventListener("pointermove", e => { if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.mv && Math.hypot(dx, dy) > 6) d.mv = true; if (d.mv) pos(d.l + dx, d.t + dy); });
        f.addEventListener("pointerup", () => { if (!d) return; const m = d.mv; d = null; if (m) LS("esm_andy_pos", JSON.stringify({ x: f.offsetLeft, y: f.offsetTop })); else abrir(); });
        let g = null; try { g = JSON.parse(LS("esm_andy_pos")); } catch (e) {}
        g ? pos(g.x, g.y) : pos(innerWidth - 72, innerHeight - 160);
        addEventListener("resize", () => pos(f.offsetLeft, f.offsetTop));
    }
    ESM_UI.REG.andy = abrir;
    window.AndyRender = render; window.AndyAPI = { empezar, temas: () => ANDY, aplicar: (x, set) => { Object.assign(st.set, set || {}); aplicar(x); } };
    const _e = window.ESM_alEntrar; window.ESM_alEntrar = function () { if (_e) _e(); construir(); };
    document.addEventListener("DOMContentLoaded", () => { if (ESM.sesion()) construir(); });
})();
