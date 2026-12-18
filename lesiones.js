/* LESIONES MÚLTIPLES: botón "Añadir" por grupo (nódulos, quistes, masas...). Cada lesión: tipo, lado/zona, ubicación, medida, características.
   En el informe: una línea por lesión en la descripción y UNA línea resumen en la impresión diagnóstica.
   Los grupos se definen en cada archivo de datos/ (campo "lesiones"). */
(function () {
    const $ = id => document.getElementById(id), up = s => String(s || "").trim().toUpperCase();
    const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; };
    const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    const med = m => { m = String(m || "").trim(); return m ? (/\b(mm|cm)\b/i.test(m) ? up(m) : up(m) + " " + (window.esmUnidad ? esmUnidad().toUpperCase() : "MM")) : ""; };
    const linea = x => { const m = med(x.m); return up(x.t) + (m ? " DE " + m : "") + (x.l ? " EN " + up(x.l) : "") + (x.u ? " (" + up(x.u) + ")" : "") + (x.c ? ". " + up(x.c) : ""); };
    function resumen(g, a) {
        if (a.length === 1) { const m = med(a[0].m); return up(a[0].t) + (m ? " DE " + m : "") + (g.lat ? (a[0].l ? " EN " + up(a[0].l) : "") : " EN " + g.pref) + "."; }
        let l = "";
        if (g.lat) {
            const s = [...new Set(a.map(x => up(x.l)).filter(Boolean))], d = s.some(x => /DERECH/.test(x)), i = s.some(x => /IZQUIERD/.test(x));
            l = d && i ? " BILATERALES" : s.length === 1 ? " EN " + s[0] : "";
        }
        return `${g.plural} MÚLTIPLES${l} (${a.length}).`;
    }
    window.aplicarLesiones = function (mod, sec, conc, ids) {
        const fams = {};
        (mod.lesiones || []).forEach(g => {
            const a = (activeSelections["les:" + g.id] || []).filter(x => x.t); if (!a.length) return;
            const ls = a.map(linea), cur = sec[g.seccion], nor = mod.normalSections[g.seccion], base = (cur && cur !== nor ? (window.componerSeccion ? componerSeccion([cur], true) : cur).replace(/^[^:]{2,60}:\s*/, "") : (g.base || "")).trim();
            const t = a.length === 1 ? ls[0] + "." : `SE IDENTIFICAN ${a.length} ${g.sust}:\n` + ls.map((l, i) => `${i + 1}) ${l}.`).join("\n");
            sec[g.seccion] = g.pref + ": " + (base ? base + "\n" : "") + t;
            if (g.fam) { const F = fams[g.fam] = fams[g.fam] || { g: [], a: [] }; F.g.push(g); F.a.push(a); }
            else { conc.push(resumen(g, a)); ids.push("les:" + g.id); }
        });
        Object.keys(fams).forEach(k => {
            const F = fams[k], g0 = F.g[0], all = [].concat(...F.a);
            const kd = (g0.kinds || []).find(([re]) => all.every(x => new RegExp(re, "i").test(x.t)));
            const P = kd ? kd[1] : g0.famPlural;
            const t = all.length === 1 ? resumen(F.g[0], F.a[0])
                : F.a.length === 2 ? (F.a.some(x => x.length > 1) ? `${P} MÚLTIPLES BILATERALES (${all.length}).` : `${P} BILATERALES.`)
                : `${P} MÚLTIPLES EN ${g0.pref} (${all.length}).`;
            conc.push(t); ids.push("les:" + k);
        });
    };
    function pintar() {
        const panel = $("findings-panel"), mod = sonoDB[currentStudyId];
        if (!panel || !mod) return;
        const old = $("esm-les"); if (old) old.remove();
        if (!(mod.lesiones || []).length) return;
        const box = el("div", null); box.id = "esm-les";
        box.append(el("div", "esm-les-t", "➕ Lesiones múltiples <small>(varios nódulos, quistes o masas)</small>"));
        mod.lesiones.forEach(g => {
            const key = "les:" + g.id, arr = activeSelections[key] || [];
            const blk = el("div", "esm-lg"), head = el("div", "esm-lh", `<span>${esc(g.label)}${arr.length ? ` <b>${arr.length}</b>` : ""}</span>`);
            const add = el("button", "esm-ladd", "➕ Añadir"); add.type = "button";
            add.onclick = () => { (activeSelections[key] = activeSelections[key] || []).push({ t: "", l: "", u: "", m: "", c: "" }); pintar(); compileReportText(); };
            head.append(add); blk.append(head);
            arr.forEach((x, i) => {
                const r = el("div", "esm-lrow");
                r.innerHTML = `<select data-f="t"><option value="">Tipo de lesión…</option>${g.tipos.map(t => `<option${t === x.t ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`
                    + (g.lados ? `<select data-f="l"><option value="">${g.lat ? "Lado" : "Zona"}…</option>${g.lados.map(t => `<option${t === x.l ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>` : "")
                    + `<input data-f="u" placeholder="${esc(g.ubic || "Ubicación")}" value="${esc(x.u)}"><input data-f="m" placeholder="Medida (ej. 12 x 8 ${window.esmUnidad ? esmUnidad() : "mm"})" value="${esc(x.m)}"><input data-f="c" placeholder="Características (opcional)" value="${esc(x.c)}">`;
                const del = el("button", "esm-ldel", "×"); del.type = "button";
                del.onclick = () => { arr.splice(i, 1); if (!arr.length) delete activeSelections[key]; pintar(); compileReportText(); };
                r.append(del);
                r.oninput = r.onchange = e => { const f = e.target.dataset.f; if (f) { x[f] = e.target.value; compileReportText(); } };
                blk.append(r);
            });
            box.append(blk);
        });
        panel.prepend(box);
    }
    const _r = renderFindingsUI;
    window.renderFindingsUI = function () { _r(); pintar(); };
})();
