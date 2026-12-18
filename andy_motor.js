/* MOTOR DE REGLAS DE ANDY: determinista, sin IA ni estadística. Funciones puras: evaluar() e informe().
   Reglas: un campo "No evaluado" nunca cuenta como negativo; no se asigna categoría con datos incompletos. */
(function (root) {
    const vacio = v => v == null || v === "" || v === "No evaluado" || (Array.isArray(v) && !v.length);
    const campo = (m, id) => m.campos.find(c => c.id === id);
    const val = (c, s) => { const v = s[c.id]; return vacio(v) ? null : v; };
    function evalEnt(m, e, s) {
        const ok = [], falta = [], contra = [];
        Object.entries(e.criterios || {}).forEach(([id, vals]) => {
            const c = campo(m, id), v = val(c, s);
            if (v == null) { falta.push(c.etq); return; }
            if (c.tipo === "multi") { const f = vals.filter(x => !v.includes(x)); f.length ? contra.push(c.etq + ": falta " + f.join(", ")) : ok.push([c.etq, vals.join(", ")]); }
            else vals.includes(v) ? ok.push([c.etq, v]) : contra.push(c.etq + ": " + v);
        });
        if (e.alguno) {
            let hay = false, desc = false;
            e.alguno.forEach(r => { const c = campo(m, r.c), v = val(c, s); if (v == null) { desc = true; return; } const h = Array.isArray(v) ? v.filter(x => r.v.includes(x)) : (r.v.includes(v) ? [v] : []); if (h.length) { hay = true; ok.push([c.etq, h.join(", ")]); } });
            if (!hay) desc ? falta.push("rasgos sin evaluar") : contra.push("no hay rasgos sospechosos");
        }
        return { ent: e, estado: contra.length ? "no" : falta.length ? "posible" : "compatible", ok, falta, contra };
    }
    function clasificar(m, s, res) {
        const t = m.clasif.tipo;
        if (t === "birads") {
            const f = m.clasif.reqCat.map(id => campo(m, id)).filter(c => val(c, s) == null).map(c => c.etq);
            if (f.length) return { txt: null, motivo: "Categoría no asignable: faltan " + f.join(", ") + "." };
            const comp = res.cand.filter(r => r.estado === "compatible"), cats = [...new Set(comp.map(r => r.ent.cat).filter(Boolean))];
            if (!comp.length) return { txt: null, motivo: "Categoría no asignable: ningún patrón del catálogo es completamente compatible." };
            if (cats.length !== 1) return { txt: null, motivo: cats.length ? "Categoría no asignable: patrones compatibles con categorías distintas (" + cats.join(", ") + ")." : "Categoría no asignable: el patrón compatible no tiene categoría definida; requiere criterio profesional." };
            const r = comp.find(x => x.ent.cat === cats[0]);
            return { txt: m.clasif.nombre + " " + cats[0], reco: r.ent.rec, cat: cats[0] };
        }
        const f = m.campos.filter(c => c.req && val(c, s) == null).map(c => c.etq);
        if (f.length) return { txt: null, motivo: "TI-RADS no asignable: faltan " + f.join(", ") + "." };
        let p = 0;
        m.campos.forEach(c => { if (!c.pts) return; const v = s[c.id]; if (c.tipo === "multi") (v || []).forEach(x => p += c.pts[c.ops.indexOf(x)] || 0); else p += c.pts[c.ops.indexOf(v)] || 0; });
        const K = m.clasif.cats.find(k => p >= k.min && p <= k.max);
        if (!K) return { txt: null, motivo: "Puntaje " + p + ": combinación no prevista en la tabla ACR; revisa los descriptores.", puntos: p };
        const d = parseFloat(String(s.dim || "").replace(",", ".")), fm = x => (s._u === "cm" ? (Math.round(x) / 10) + " cm" : x + " mm"); let reco;
        if (K.fna == null) reco = "No requiere PAAF ni seguimiento por esta categoría.";
        else if (!(d > 0)) reco = `Falta el tamaño: PAAF si mide ${fm(K.fna)} o más; seguimiento si mide ${fm(K.seg)} o más.`;
        else reco = d >= K.fna ? `PAAF recomendada (mide ${fm(d)}; umbral ${fm(K.fna)}).` : d >= K.seg ? `Seguimiento ecográfico (mide ${fm(d)}; umbral ${fm(K.seg)}).` : `Por debajo del umbral de seguimiento (${fm(K.seg)}).`;
        return { txt: `ACR TI-RADS ${K.n} (${p} puntos)`, reco, cat: K.n, puntos: p };
    }
    function evaluar(m, s) {
        const hechos = m.campos.filter(c => !c.meta && val(c, s) != null).map(c => ({ etq: c.etq, valor: Array.isArray(s[c.id]) ? s[c.id].join(", ") : s[c.id] }));
        const faltReq = m.campos.filter(c => c.req && val(c, s) == null).map(c => c.etq);
        const nEval = m.campos.filter(c => c.req && val(c, s) != null).length, min = m.minimo || 3;
        const res = { hechos, faltReq, cand: [], descartadas: [], suficiente: nEval >= min, minimo: min, clasif: null };
        if (res.suficiente) (m.entidades || []).forEach(e => { const r = evalEnt(m, e, s); (r.estado === "no" ? res.descartadas : res.cand).push(r); });
        res.cand.sort((a, b) => (a.estado === "compatible" ? 0 : 1) - (b.estado === "compatible" ? 0 : 1));
        if (m.clasif) res.clasif = clasificar(m, s, res);
        return res;
    }
    const LIM = "La compatibilidad ecográfica no equivale a confirmación histológica. Los campos no evaluados no se consideran negativos. Todo resultado requiere revisión del profesional.";
    function informe(m, s, res, ctx) {
        const L = [], H = res.hechos.map(h => `${h.etq}: ${h.valor}`);
        L.push("ESTUDIO: " + (ctx.titulo || m.nombre).toUpperCase());
        if (ctx.tecnica) L.push(ctx.tecnica);
        L.push("HALLAZGOS: " + (H.length ? H.join("; ").toUpperCase() + "." : "SIN DATOS."));
        if (s.dim) L.push("MEDICIONES: " + String(s.dim).toUpperCase() + " " + (ctx.unidad || "mm").toUpperCase() + ".");
        if (s.loc) L.push("LOCALIZACIÓN: " + String(s.loc).toUpperCase() + ".");
        const comp = res.cand.filter(r => r.estado === "compatible").map(r => r.ent.nombre), pos = res.cand.filter(r => r.estado === "posible").map(r => r.ent.nombre);
        L.push("IMPRESIÓN DIAGNÓSTICA:");
        L.push(comp.length ? "COMPATIBLE CON: " + comp.join("; ").toUpperCase() + "." : pos.length ? "POSIBLE COMPATIBILIDAD (FALTAN DATOS) CON: " + pos.join("; ").toUpperCase() + "." : "NO SE IDENTIFICA UN PATRÓN COMPATIBLE CON LOS DATOS INGRESADOS.");
        if (res.clasif) L.push("CLASIFICACIÓN: " + (res.clasif.txt ? res.clasif.txt.toUpperCase() + " (" + m.version + ")." : res.clasif.motivo.toUpperCase()));
        if (res.clasif && res.clasif.reco) L.push("RECOMENDACIÓN: " + res.clasif.reco.toUpperCase());
        if (res.faltReq.length) L.push("CAMPOS NO EVALUADOS: " + res.faltReq.join(", ").toUpperCase() + ".");
        L.push(LIM.toUpperCase());
        return L.join("\n");
    }
    root.AndyMotor = { evaluar, informe, LIM };
    if (typeof module !== "undefined") module.exports = root.AndyMotor;
})(typeof window !== "undefined" ? window : globalThis);
