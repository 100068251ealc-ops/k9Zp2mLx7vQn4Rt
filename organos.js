/* COLORES POR ÓRGANO en "Variables y Medidas del Estudio Activo": cada casilla toma el color de su órgano y se muestra una leyenda. */
(function () {
    const N = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const ORG = {
        higado: ["Hígado", 38], vesicula: ["Vesícula y vías biliares", 140], pancreas: ["Páncreas", 22], bazo: ["Bazo", 275], rinon: ["Riñón", 212],
        vejiga: ["Vejiga", 188], vasos: ["Vasos / Doppler", 0], ganglio: ["Ganglios", 215, 12], utero: ["Útero", 330], endometrio: ["Endometrio", 312],
        ovario: ["Ovarios", 262], prostata: ["Próstata", 172], testiculo: ["Testículo", 235], mama: ["Mama", 348], tiroides: ["Tiroides", 100],
        feto: ["Feto / obstetricia", 195], musculo: ["Partes blandas / músculo", 28], cerebro: ["Cerebro", 250], lesion: ["Lesión (general)", 215, 8]
    };
    function organo(m) {
        const id = N(m.id), lb = N(m.label), s = id + " " + lb;
        if (/ganglio|axi_|nivel ganglionar/.test(s)) return "ganglio";
        if (/vejiga|vesical|residuo|pre miccional|post miccional|^pared_v$|^masa_v$|^ves_lit$/.test(id + " " + lb)) return "vejiga";
        if (/porta|higado/.test(s)) return "higado";
        if (/ves\.|lito_ves|pared_ves|polipo_ves|coledoco/.test(s)) return "vesicula";
        if (/wirsung|pancrea/.test(s)) return "pancreas";
        if (/bazo/.test(s)) return "bazo";
        if (/\b(rd|ri)\b|^(lit_d|lit_i|q_d|q_i|les_rd|les_ri)$/.test(lb) || /^(lit_d|lit_i|q_d|q_i|les_rd|les_ri)$/.test(id)) return "rinon";
        if (/prost/.test(s)) return "prostata";
        if (/testicul|varicocele|^(td|ti|var_d|var_i)$/.test(s)) return "testiculo";
        if (/tiroid|istmo|^nod_|nodulo|vol\. lt|nivel/.test(s) && !/utero/.test(s)) return "tiroides";
        if (/cuerpo luteo|ovario|^(od|oi|od_mm|oi_mm|quiste_ov_mm)$/.test(s)) return "ovario";
        if (/endometri|^endo(_mm|_cm)?$/.test(id)) return "endometrio";
        if (/utero|mioma|^u_(l|ap|t)$/.test(s)) return "utero";
        if (/^(mm_|loc_)|mama/.test(id) || /lesion m[di]|ubic\. m[di]/.test(lb)) return "mama";
        if (/^(eg|lcn|fcf|tn|dbp|cc|ca|lf|lb|oz|ila|cervix|pres|plac|sg_mm|fcf_a|fcf_b|afi_a|afi_b|pres_a|pres_b)/.test(id) || /gest|feto/.test(lb)) return "feto";
        if (/^(seg|lado|est_pct|vps|safena_mm|reflujo_s|baker_mm|ao_mm)$/.test(id) || /aorta|baker|safena/.test(lb)) return "vasos";
        if (/^(reg|tend|prof_mm)$/.test(id)) return "musculo";
        if (/^vent_mm$/.test(id)) return "cerebro";
        return "lesion";
    }
    const css = h => { const [, hh, sat] = h; return hh; };
    function pintar() {
        const mod = sonoDB[currentStudyId], panel = document.getElementById("measurements-panel"); if (!mod || !panel) return;
        const cajas = panel.children, usados = [];
        (mod.measurements || []).forEach((m, i) => {
            const c = cajas[i]; if (!c) return;
            const k = organo(m), [nom, h, sat] = ORG[k], S = sat === undefined ? 70 : sat;
            c.style.background = `hsl(${h} ${S}% 50% / .13)`; c.style.borderColor = `hsl(${h} ${S}% 45% / .55)`;
            c.style.borderLeft = `5px solid hsl(${h} ${S + 5}% 42%)`; c.dataset.organo = k;
            const l = c.querySelector("label"); if (l) l.style.color = `hsl(${h} ${Math.min(S, 70)}% 26%)`;
            if (!usados.includes(k)) usados.push(k);
        });
        let ley = document.getElementById("esm-leyenda");
        if (!ley) { ley = document.createElement("div"); ley.id = "esm-leyenda"; panel.before(ley); }
        ley.innerHTML = usados.map(k => { const [nom, h, sat] = ORG[k], S = sat === undefined ? 70 : sat; return `<span style="background:hsl(${h} ${S}% 50% / .16);border:1px solid hsl(${h} ${S}% 45% / .6);color:hsl(${h} ${Math.min(S, 70)}% 24%)"><i style="background:hsl(${h} ${S + 5}% 42%)"></i>${nom}</span>`; }).join("");
    }
    const _r = window.renderMeasurementsUI; window.renderMeasurementsUI = function () { _r(); pintar(); };
})();
