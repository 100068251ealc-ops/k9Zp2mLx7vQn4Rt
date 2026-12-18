/* FASE 2: calculadoras, clasificaciones, conclusión automática y texto plano. */
(function () {
    const { modal, el, esc, cfgGet, cfgSet, REG } = ESM_UI, $ = id => document.getElementById(id);
    const plano = t => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).catch(() => { const a = el("textarea", { value: t }); document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); });
    const f1 = n => (Math.round(n * 10) / 10).toString();
    const sem = d => `${Math.floor(d / 7)} SEMANAS ${Math.round(d % 7)} DÍAS`;
    const lbs = g => { const l = g / 453.592, e = Math.floor(l); return { lb: String(e), oz: String(Math.round((l - e) * 16)) }; };
    // ---- Calculadoras ----
    const CALC = {
        prostata: { t: "Volumen prostático (cm)", c: [["l", "Longitud"], ["ap", "AP"], ["t", "Transverso"]], f: v => { const ml = v.l * v.ap * v.t * 0.52; return [`${f1(ml)} mL (≈ ${f1(ml)} g)`, { prost_g: f1(ml) }]; } },
        vejiga: { t: "Volumen vesical (cm)", c: [["l", "Longitud"], ["ap", "AP"], ["t", "Transverso"]], f: v => { const ml = v.l * v.ap * v.t * 0.52; return [`${f1(ml)} mL`, { resid_ml: f1(ml) }]; } },
        ovario: { t: "Volumen ovárico (cm)", c: [["l", "Longitud"], ["ap", "AP"], ["t", "Transverso"]], f: v => [`${f1(v.l * v.ap * v.t * 0.523)} mL`, {}] },
        lcn: { t: "Edad gestacional por LCN (mm)", c: [["lcn", "LCN"]], f: v => { const d = 8.052 * Math.sqrt(v.lcn) + 23.73; return [`${sem(d)} (Robinson)`, { eg: sem(d) }]; } },
        bio: { t: "Biometría fetal (mm)", c: [["dbp", "DBP"], ["cc", "CC"], ["ca", "CA"], ["lf", "LF"]], f: v => {
            const b = v.dbp / 10, h = v.cc / 10, a = v.ca / 10, l = v.lf / 10;
            const ga = 10.85 + 0.06 * h * l + 0.67 * b + 0.168 * a;
            const w = Math.pow(10, 1.3596 - 0.00386 * a * l + 0.0064 * h + 0.00061 * b * a + 0.0424 * a + 0.174 * l);
            return [`EG ${sem(ga * 7)} (Hadlock) · Peso estimado ${Math.round(w)} g`, Object.assign({ eg: sem(ga * 7), peso: String(Math.round(w)) }, lbs(w))];
        } }
    };
    REG.calc = () => {
        const b = el("div", { className: "esm-cuerpo" }, `<label>Cálculo</label><select id="ca-t">${Object.entries(CALC).map(([k, x]) => `<option value="${k}">${x.t}</option>`).join("")}</select><div id="ca-in"></div><button type="button" class="esm-btn-p" id="ca-go">Calcular</button><div id="ca-res" class="esm-norm" style="margin-top:10px;display:none"></div><button type="button" class="esm-btn-p" id="ca-use" style="display:none">Usar en el informe</button>`);
        let vals = {};
        const pintar = () => { const c = CALC[b.querySelector("#ca-t").value]; b.querySelector("#ca-in").innerHTML = c.c.map(([k, l]) => `<label>${l}</label><input type="number" step="any" data-c="${k}">`).join(""); b.querySelector("#ca-res").style.display = b.querySelector("#ca-use").style.display = "none"; };
        b.querySelector("#ca-t").onchange = pintar; pintar();
        b.querySelector("#ca-go").onclick = () => {
            const c = CALC[b.querySelector("#ca-t").value], v = {};
            for (const i of b.querySelectorAll("[data-c]")) { v[i.dataset.c] = parseFloat(i.value); if (!(v[i.dataset.c] > 0)) { showToast("Completa todos los campos"); return; } }
            const [txt, fill] = c.f(v); vals = fill;
            const r = b.querySelector("#ca-res"); r.textContent = txt; r.style.display = "block"; b.querySelector("#ca-use").style.display = Object.keys(fill).length ? "block" : "none";
        };
        b.querySelector("#ca-use").onclick = () => {
            const ms = sonoDB[currentStudyId].measurements.map(m => m.id), ok = Object.keys(vals).filter(k => ms.includes(k));
            ok.forEach(k => currentMeasurements[k] = vals[k]);
            if (ok.length) { renderMeasurementsUI(); compileReportText(); showToast("Medidas aplicadas: " + ok.join(", ")); } else showToast("Este estudio no tiene campo para ese dato");
        };
        modal("🧮 Calculadoras", b);
    };
    // ---- Clasificaciones ----
    const CL = {
        "FIGO (miomas)": [["0", "Pediculado intracavitario"], ["1", "Submucoso, <50% intramural"], ["2", "Submucoso, ≥50% intramural"], ["3", "Intramural, en contacto con el endometrio"], ["4", "Intramural"], ["5", "Subseroso, ≥50% intramural"], ["6", "Subseroso, <50% intramural"], ["7", "Subseroso pediculado"], ["8", "Otros (cervical, parasitario)"]],
        "Bosniak (quistes renales)": [["I", "Quiste simple: pared fina, sin septos ni calcificaciones. Benigno."], ["II", "Pocos septos finos o calcificación fina; lesión hiperdensa homogénea <3 cm. Benigno."], ["IIF", "Múltiples septos finos o leve engrosamiento; hiperdensa ≥3 cm. Control."], ["III", "Pared o septos engrosados e irregulares con realce. Indeterminado."], ["IV", "Componentes sólidos con realce. Sospecha de malignidad."]],
        "O-RADS US (masas anexiales)": [["0", "Estudio incompleto"], ["1", "Ovario normal (folículo o cuerpo lúteo ≤3 cm). Riesgo ~0%"], ["2", "Casi seguramente benigna (<1%): quiste simple <10 cm, lesiones típicas <10 cm"], ["3", "Riesgo bajo (1 a <10%): quiste típico ≥10 cm, multilocular liso <10 cm, sólido liso"], ["4", "Riesgo intermedio (10 a <50%): multilocular ≥10 cm, componentes sólidos o papilares"], ["5", "Riesgo alto (≥50%): sólido irregular, ascitis o nódulos peritoneales"]]
    };
    REG.clasif = () => {
        const b = el("div", { className: "esm-cuerpo" }, `<select id="cl-t">${Object.keys(CL).map(k => `<option>${k}</option>`).join("")}</select><div id="cl-l"></div><p style="font-size:11px;color:#64748b">Resumen orientativo; valide con la guía vigente.</p>`);
        const pintar = () => { const k = b.querySelector("#cl-t").value; b.querySelector("#cl-l").innerHTML = ""; CL[k].forEach(([c, d]) => { const r = el("div", { className: "esm-row" }, `<span><b>${c}</b> · ${esc(d)}</span>`); const x = el("button", { type: "button", className: "esm-btn", textContent: "Copiar" }); x.onclick = () => plano(`CLASIFICACION ${k.split(" (")[0].toUpperCase()} ${c}: ${d.toUpperCase()}`).then(() => showToast("Copiado")); r.append(x); b.querySelector("#cl-l").append(r); }); };
        b.querySelector("#cl-t").onchange = pintar; pintar(); modal("📊 Clasificaciones", b);
    };
    // ---- Conclusión automática (formato) ----
    window.ESM_formConcl = t => {
        const f = cfgGet().concl || "", i = t.search(/IMPRESI[OÓ]N DIAGN[OÓ]STICA:?/); if (!f || i < 0) return t;
        const h = t.slice(0, i + 22), ls = t.slice(i + 22).split("\n").map(x => x.trim()).filter(Boolean);
        return h + "\n" + ls.map((x, n) => (f === "num" ? `${n + 1}. ` : "- ") + x.replace(/^(\d+\.|-)\s*/, "")).join("\n");
    };
    REG.concl = () => {
        const c = cfgGet(), b = el("div", { className: "esm-cuerpo" }, `<label>Formato de la impresión diagnóstica al copiar</label><select id="cn-f"><option value="">Tal cual se genera</option><option value="num">Lista numerada (1. 2. 3.)</option><option value="vin">Con guiones (- )</option></select><p style="font-size:12px;color:#475569">Las conclusiones se generan solas al marcar hallazgos; aquí eliges cómo se entregan.</p><button type="button" class="esm-btn-p" id="cn-c">Copiar solo la conclusión</button>`);
        b.querySelector("#cn-f").value = c.concl || "";
        b.querySelector("#cn-f").onchange = e => { const x = cfgGet(); x.concl = e.target.value; cfgSet(x); showToast("Formato guardado"); };
        b.querySelector("#cn-c").onclick = () => { const v = ESM_formConcl($("report-output").value), i = v.search(/IMPRESI[OÓ]N DIAGN[OÓ]STICA:?/); copiarRico(i >= 0 ? v.slice(i) : v).then(() => showToast("Conclusión copiada")); };
        modal("✍️ Conclusión automática", b);
    };
    // ---- Texto plano ----
    REG.plano = () => {
        const b = el("div", { className: "esm-cuerpo" }, `<label class="esm-chk"><input type="checkbox" id="pl-a" checked> Quitar acentos</label><label class="esm-chk"><input type="checkbox" id="pl-m" checked> Todo en mayúsculas</label><label class="esm-chk"><input type="checkbox" id="pl-v" checked> Quitar líneas vacías</label><label class="esm-chk"><input type="checkbox" id="pl-u"> Todo en una sola línea</label><textarea id="pl-t" rows="10" readonly></textarea><button type="button" class="esm-btn-p" id="pl-c">Copiar texto plano</button>`);
        const gen = () => { let t = (window.ESM_envolver || (x => x))($("report-output").value);
            if (b.querySelector("#pl-a").checked) t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[–—]/g, "-");
            if (b.querySelector("#pl-m").checked) t = t.toUpperCase();
            if (b.querySelector("#pl-v").checked) t = t.split("\n").filter(x => x.trim()).join("\n");
            if (b.querySelector("#pl-u").checked) t = t.replace(/\s*\n\s*/g, " ");
            b.querySelector("#pl-t").value = t; };
        b.addEventListener("change", gen); gen();
        b.querySelector("#pl-c").onclick = () => plano(b.querySelector("#pl-t").value).then(() => showToast("Texto plano copiado"));
        modal("📄 Texto plano (RIS/PACS)", b);
    };
})();
