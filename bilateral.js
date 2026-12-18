/* BILATERAL: si marcas la misma patología en ambos lados, la impresión diagnóstica dice BILATERAL (sin medidas).
   Los pares se detectan solos: dos hallazgos cuya conclusión es igual salvo DERECHO/IZQUIERDO (o sus variables _d/_i, _rd/_ri). */
(function () {
    const SIDE = /DERECH[OA]S?|IZQUIERD[OA]S?/gi, S = "\u0001";
    const norm = t => t.replace(SIDE, "§").replace(/\{(\w+?)_?(?:r?d|r?i)\}/g, "{$1§}").replace(/\b(OD|OI|MD|MI|LD|LI)\b/g, "§").toUpperCase();
    const cache = new WeakMap();
    function pares(mod) {
        const c = cache.get(mod); if (c && c.n === mod.findings.length) return c.m;
        const g = {}, m = {};
        mod.findings.forEach(f => { if (f.type === "checkbox" && /DERECH|IZQUIERD/i.test(f.conclusionText || "")) (g[norm(f.conclusionText)] = g[norm(f.conclusionText)] || []).push(f); });
        Object.values(g).forEach(a => {
            if (a.length !== 2) return;
            const d = a.find(f => /DERECH/i.test(f.conclusionText)), i = a.find(f => /IZQUIERD/i.test(f.conclusionText));
            if (!d || !i || d === i) return;
            const t = d.conclusionText.replace(/\bDEL OVARIO (?:DERECHO|IZQUIERDO)/gi, "DE AMBOS OVARIOS").replace(/\bOVARIO (?:DERECHO|IZQUIERDO)/gi, "AMBOS OVARIOS").replace(SIDE, "BILATERAL").replace(/\s*\([^()]*\{[^}]*\}[^()]*\)/g, "")
                .replace(/\s+DE\s+\{\w+\}\s*(?:MM|CM)/gi, "").replace(/\{(\w+?)_?(?:r?d|r?i)\}/g, S);
            m[d.id] = { con: i.id, t }; m[i.id] = { con: d.id, t };
        });
        cache.set(mod, { n: mod.findings.length, m }); return m;
    }
    window.fusionarBilateral = function (mod, conc, ids) {
        if (!mod) return;
        const m = pares(mod), usado = new Set(), oc = [], oi = [];
        ids.forEach((id, k) => {
            if (usado.has(k)) return; usado.add(k);
            const p = m[id], j = p ? ids.indexOf(p.con) : -1;
            if (j >= 0 && j !== k && !usado.has(j)) { usado.add(j); oc.push(p.t); } else oc.push(conc[k]);
            oi.push(id);
        });
        conc.length = 0; ids.length = 0; oc.forEach(x => conc.push(x)); oi.forEach(x => ids.push(x));
    };
})();
