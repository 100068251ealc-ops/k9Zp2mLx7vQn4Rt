/* COMBOS: un toque marca varios hallazgos a la vez. Los hallazgos siguen pudiendo marcarse por separado.
   Combos de fábrica: campo "combos" de cada archivo de datos/. Combos propios: botón "Guardar selección actual como combo". */
(function () {
    const { modal, esc } = ESM_UI, $ = id => document.getElementById(id);
    const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
    const J = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
    const propios = () => J("esm_combos", {})[currentStudyId] || [];
    const fabrica = () => ((window.ESTUDIOS || {})[currentStudyId] || {}).combos || [];
    function capturar() {
        const s = {};
        Object.entries(activeSelections).forEach(([k, v]) => { if (Array.isArray(v)) { if (v.length) s[k] = v.map(x => ({ t: x.t, l: x.l, u: x.u, m: "", c: x.c })); } else if (v) s[k] = v; });
        return s;
    }
    function etiquetas(sel) {
        const mod = sonoDB[currentStudyId];
        return Object.entries(sel).map(([k, v]) => {
            if (Array.isArray(v)) return v.map(x => x.t).join(", ");
            const f = mod.findings.find(x => x.id === k); return f ? f.label + (f.category ? " (" + f.category + ")" : "") + (typeof v === "string" ? ": " + v : "") : k;
        });
    }
    function aplicar(c) {
        const mod = sonoDB[currentStudyId];
        Object.entries(c.sel).forEach(([k, v]) => {
            if (Array.isArray(v)) { if (!k.startsWith("les:")) return; const a = activeSelections[k] = activeSelections[k] || []; v.forEach(x => { if (!a.some(y => y.t === x.t && y.l === x.l && y.u === x.u)) a.push(Object.assign({}, x)); }); }
            else if (mod.findings.some(f => f.id === k)) activeSelections[k] = v;
        });
        renderFindingsUI(); compileReportText(); showToast("Combo aplicado ⚡ " + c.n);
    }
    function guardar() {
        const sel = capturar(); if (!Object.keys(sel).length) return showToast("Marca primero los hallazgos que quieres guardar");
        const b = el("div", "esm-cuerpo", `<label>Nombre del combo</label><input id="cb-n" placeholder="Ej.: Colecistectomía + litiasis renal derecha"><label>Incluye</label><div class="esm-norm">${etiquetas(sel).map(esc).join("<br>")}</div><p style="font-size:11px;color:#64748b">Las medidas no se guardan: las llenas cada vez.</p><button type="button" class="esm-btn-p" id="cb-g">Guardar combo</button>`);
        const o = modal("⚡ Guardar combo", b);
        b.querySelector("#cb-g").onclick = () => {
            const n = b.querySelector("#cb-n").value.trim(); if (!n) return showToast("Ponle un nombre");
            const t = J("esm_combos", {}); (t[currentStudyId] = t[currentStudyId] || []).push({ n, sel });
            localStorage.setItem("esm_combos", JSON.stringify(t)); if (ESM.audit) ESM.audit("Creó combo «" + n + "» en " + sonoDB[currentStudyId].title);
            o.remove(); pintar(); showToast("Combo guardado ⚡");
        };
    }
    function pintar() {
        const panel = $("findings-panel"); if (!panel) return;
        const old = $("esm-combos"); if (old) old.remove();
        const box = el("div"); box.id = "esm-combos";
        box.append(el("div", "esm-cb-t", "⚡ Combos <small>(un toque marca varios hallazgos)</small>"));
        const fila = el("div", "esm-cb-f");
        fabrica().forEach(c => { const x = el("button", "esm-cb", esc(c.n)); x.type = "button"; x.onclick = () => aplicar(c); fila.append(x); });
        propios().forEach((c, i) => {
            const w = el("span", "esm-cb propio"); const x = el("button", "", "★ " + esc(c.n)); x.type = "button"; x.onclick = () => aplicar(c);
            const d = el("button", "esm-cb-x", "×"); d.type = "button"; d.title = "Eliminar combo";
            d.onclick = () => { if (!confirm("¿Eliminar el combo «" + c.n + "»?")) return; const t = J("esm_combos", {}); t[currentStudyId].splice(i, 1); localStorage.setItem("esm_combos", JSON.stringify(t)); pintar(); };
            w.append(x, d); fila.append(w);
        });
        const g = el("button", "esm-cb nuevo", "＋ Guardar selección actual como combo"); g.type = "button"; g.onclick = guardar; fila.append(g);
        box.append(fila); panel.prepend(box);
    }
    const _r = renderFindingsUI; window.renderFindingsUI = function () { _r(); pintar(); };
})();
