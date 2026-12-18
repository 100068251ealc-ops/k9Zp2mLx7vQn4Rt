/* MEDIDAS OPCIONALES: campos vacíos no aparecen en el informe; fuera de rango muestran aviso y sugieren la patología. */
(function () {
    const S = "\u0001";
    const NUM = `${S}(?:\\s*[xX×]\\s*${S})*`;
    const W = "(?:aproximadamente|medida|eje|largo|su|en|extensión|mayor|distancia|un|una|el|la|línea|medioclavicular|derecha|izquierda|espesor|diámetro|grosor|tamaño|longitud|longitudinal|máximo|medio|parenquimatoso|transverso|frecuencia|cardíaca|volumen|peso|eje|corto|estimado|de|del|edad|gestacional|por|biometría)";
    const RE_PAR = new RegExp(`\\s*\\([^()]*${S}[^()]*\\)`, "g");
    const RE_VAL = new RegExp(`\\s*,?\\s*(?:(?<![A-Za-zÁ-ú])(?:que\\s+miden|que\\s+mide|midiendo|miden|mide|alcanzando|con|de|del|a|en|por)\\s+(?:${W}\\s+){0,9})?${NUM}(?:\\s*(?:mm|mL|g|cm|lpm|s|%|sem|libras|oz|cc|bpm)\\b)?`, "gi");
    const limpiarLinea = l => l.replace(RE_PAR, "").replace(RE_VAL, "").replace(new RegExp(`\\s*${S}`, "g"), "")
        .replace(/[ \t]{2,}/g, " ").replace(/\s+([,.;:])/g, "$1").replace(/:\s*,/g, ":").replace(/,\s*,/g, ",").replace(/,\s*\./g, ".").replace(/:\s*\./g, ":.");
    window.limpiarVacios = function (t) {
        if (!t.includes(S)) return t;
        const out = t.split("\n").map(l => {
            if (!l.includes(S)) return l;
            const c = limpiarLinea(l).trim();
            return /^[^.]{0,32}:\.?$|^[A-ZÁÉÍÓÚÑ]{1,4}\.$/.test(c) ? null : c;
        }).filter(l => l !== null);
        return out.filter((l, i) => !(/^BIOMETR[IÍ]A FETAL.*:$/.test(l) && !/^(BPD|HC|AC|FL|PESO)/.test(out[i + 1] || ""))).join("\n").replace(/\n{3,}/g, "\n\n");
    };;

    const num = s => parseFloat(String(s).replace(",", "."));
    window.esmUnidad = () => { try { return (JSON.parse(localStorage.getItem("esm_cfg")) || {}).unidad === "cm" ? "cm" : "mm"; } catch (e) { return "mm"; } };
    const baseU = m => { const k = /\((mm|cm)\)/i.exec(m.label || ""); return k ? k[1].toLowerCase() : (/_mm$/.test(m.id) ? "mm" : null); };
    const fac = m => { const b = baseU(m), U = esmUnidad(); return b === "mm" && U === "cm" ? 0.1 : b === "cm" && U === "mm" ? 10 : 1; };
    const fmt = x => String(Math.round(x * 100) / 100);
    window.esmConvertirMedidas = function (de, a) {
        if (de === a || typeof sonoDB === "undefined" || !sonoDB[currentStudyId]) return;
        sonoDB[currentStudyId].measurements.forEach(m => { const v = currentMeasurements[m.id]; if (baseU(m) && v !== undefined && /^\s*\d+([.,]\d+)?\s*$/.test(String(v))) currentMeasurements[m.id] = fmt(num(v) * (de === "mm" ? 0.1 : 10)); });
    };
    window.esmRefrescarMedidas = () => { try { renderMeasurementsUI(); compileReportText(); } catch (e) {} };
    const _med = renderMeasurementsUI;
    window.renderMeasurementsUI = function () {
        _med();
        const mod = sonoDB[currentStudyId], R = (window.RANGOS || {})[currentStudyId] || {}, U = esmUnidad();
        const inputs = document.querySelectorAll("#measurements-panel input"), labels = document.querySelectorAll("#measurements-panel label");
        (mod.measurements || []).forEach((m, i) => {
            const r = R[m.id], inp = inputs[i], f = fac(m);
            if (labels[i] && baseU(m)) labels[i].textContent = (m.label || "").replace(/\((mm|cm)\)/i, "(" + U + ")");
            if (!inp) return;
            inp.placeholder = r ? `normal ${r[0] > 0 && r[1] ? fmt(r[0] * f) + "–" + fmt(r[1] * f) : "≤ " + fmt(r[1] * f)}` : "opcional";
            inp.addEventListener("input", chequear);
        });
        chequear();
    };
    function chequear() {
        const mod = sonoDB[currentStudyId], R = (window.RANGOS || {})[currentStudyId] || {}, U = esmUnidad();
        const inputs = document.querySelectorAll("#measurements-panel input");
        let box = document.getElementById("esm-avisos");
        if (!box) { box = document.createElement("div"); box.id = "esm-avisos"; document.getElementById("measurements-panel").before(box); }
        box.innerHTML = "";
        (mod.measurements || []).forEach((m, i) => {
            const r = R[m.id], inp = inputs[i], f = fac(m);
            if (inp) inp.classList.remove("esm-fuera");
            const v = num(currentMeasurements[m.id]) / f;
            if (!r || isNaN(v)) return;
            const alto = v > r[1] + 1e-9, bajo = v < r[0] - 1e-9;
            if (!alto && !bajo) return;
            if (inp) inp.classList.add("esm-fuera");
            const fid = alto ? r[2] : r[3], fd = mod.findings.find(x => x.id === fid);
            const d = document.createElement("div");
            d.className = "esm-aviso";
            d.append(`⚠ ${m.label.replace(/\s*\(.*\)/, "")}: ${currentMeasurements[m.id]} (${alto ? "sobre" : "bajo"} el rango ${fmt(r[0] * f)}–${fmt(r[1] * f)}${baseU(m) ? " " + U : ""}). `);
            if (fd) {
                const on = fd.type === "checkbox" ? activeSelections[fd.id] === true : (activeSelections[fd.id] && activeSelections[fd.id] !== fd.options[0]);
                if (on) d.append(`${fd.label}: ya marcado.`);
                else {
                    d.append(`¿Marcar "${fd.label}"? `);
                    const bt = document.createElement("button");
                    bt.type = "button"; bt.textContent = "Marcar";
                    bt.onclick = () => { activeSelections[fd.id] = fd.type === "checkbox" ? true : fd.options[1]; renderFindingsUI(); compileReportText(); chequear(); };
                    d.appendChild(bt);
                }
            }
            box.appendChild(d);
        });
        box.style.display = box.children.length ? "block" : "none";
    }
})();
