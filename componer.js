/* COMPOSICIÓN DE DESCRIPCIONES: si hay 2 o más hallazgos en el mismo órgano, se suman sus partes patológicas
   (sin las frases "normales" o negativas que se contradicen entre sí). Con un solo hallazgo, el texto sale completo. */
(function () {
    const NORM = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9{}]+/g, " ").trim();
    const ANCLA = /\b(tamano|contornos?|ecogenicidad|ecoestructura|parenquima|forma|situacion|diferenciacion|relacion|corticomedular|ecotextura|bordes|aspecto)\b/;
    const ADJ = /\b(normal(es)?|conservad[oa]s?|preservad[oa]s?|regulares?|homogene[oa]s?|habitual|lisos?|adecuad[oa]s?|simetric[oa]s?)\b/;
    const CUE = /(aument|increment|disminu|reduc|hipo|hiper|dilat|engros|atrof|nodular|heterogen|prominen|deform|calcific|ausen|no visualiz|lesion|imagen|nodulo|quiste|masa|colecci|calculo|litiasis|polipo|irregular)/;
    function tipo(c) {
        const n = NORM(c);
        if (/^(sin |no se |libre de|ausencia de)/.test(n)) return "neg";
        if (/^ortotopic[oa]$/.test(n)) return "norm";
        if (ANCLA.test(n) && ADJ.test(n) && !CUE.test(n) && !/[{0-9]/.test(c)) return "norm";
        return "pat";
    }
    const oraciones = c => c.split(/(?<=\.)\s+/).map(o => o.replace(/\.$/, "").trim()).filter(Boolean);
    const clausulas = o => o.split(/,\s+/).map(x => x.trim()).filter(Boolean);
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    window.componerSeccion = function (textos, soloPat) {
        const m = textos[0].match(/^[^:]{2,60}:\s*/), pref = m ? m[0] : "";
        const cuerpos = textos.map(t => t.replace(/^[^:]{2,60}:\s*/, ""));
        const out = [], vistos = new Set();
        cuerpos.forEach(c => oraciones(c).forEach(o => {
            const k = clausulas(o).filter(x => tipo(x) === "pat"); if (!k.length) return;
            const s = k.join(", "), key = NORM(s); if (vistos.has(key)) return; vistos.add(key); out.push(cap(s) + ".");
        }));
        const negs = cuerpos.map(c => oraciones(c).flatMap(clausulas).filter(x => tipo(x) === "neg"));
        const comunes = (negs[0] || []).filter(x => negs.every(a => a.some(y => NORM(y) === NORM(x))));
        if (!soloPat && comunes.length && out.length) out.push(cap([...new Set(comunes)].join(", ")) + ".");
        return out.length ? pref + out.join(" ") : textos[textos.length - 1];
    };
    window.componerTipo = tipo;
})();
