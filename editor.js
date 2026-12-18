/* HOJA DEL INFORME CON BARRA DE EDICIÓN. #report-output es ahora un editor con formato que conserva la API de un textarea (.value),
   así el resto de la app funciona igual. Títulos TÉCNICA, IMPRESIÓN DIAGNÓSTICA y RECOMENDACIONES salen en negrita.
   Las opciones de la barra (fuente, tamaño, alineación, interlineado) se guardan en "esm_editor" y se mantienen hasta que las cambies. */
(function () {
    const ed = document.getElementById("report-output"); if (!ed) return;
    const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const TIT = /^(T[EÉ]CNICA:|IMPRESI[OÓ]N DIAGN[OÓ]STICA:|RECOMENDACIONES:)/i;
    const REC = /^HACER CORRELACI[OÓ]N/i;
    const FUENTES = ["Arial", "Calibri", "Cambria", "Times New Roman", "Georgia", "Verdana", "Tahoma", "Segoe UI", "Courier New", "Consolas"];
    const TAMANOS = [8, 9, 10, 11, 12, 13, 14, 16, 18, 20, 24];
    const INTER = [["1", "1.0"], ["1.15", "1.15"], ["1.3", "1.3"], ["1.5", "1.5"], ["2", "2.0"]];
    const DEF = { font: "Arial", size: 11, align: "left", lh: "1.3" };
    const J = () => { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem("esm_editor")) || {}); } catch (e) { return Object.assign({}, DEF); } };
    let P = J();
    const guardar = () => localStorage.setItem("esm_editor", JSON.stringify(P));

    function lineaHTML(l) {
        if (!l) return "<div><br></div>";
        const m = l.match(TIT);
        if (m) return `<div><b>${esc(m[1])}</b>${esc(l.slice(m[1].length))}</div>`;
        if (REC.test(l)) return `<div><b>RECOMENDACIONES:</b> ${esc(l)}</div>`;
        return `<div>${esc(l)}</div>`;
    }
    const htmlDe = t => t.split("\n").map(lineaHTML).join("");
    const gen = f => /Times|Georgia|Cambria/.test(f) ? "serif" : /Courier|Consolas/.test(f) ? "monospace" : "sans-serif";
    const estilo = () => `font-family:'${P.font}',${gen(P.font)};font-size:${P.size}pt;line-height:${P.lh};text-align:${P.align};`;

    Object.defineProperty(ed, "value", {
        get() {
            const k = [...ed.children];
            const t = k.length && k.every(x => x.tagName === "DIV") ? k.map(x => x.textContent).join("\n") : ed.innerText;
            return t.replace(/\u00a0/g, " ").replace(/\n+$/, "");
        },
        set(v) { ed.innerHTML = htmlDe(String(v == null ? "" : v)); }
    });
    ed.contentEditable = "true"; ed.setAttribute("role", "textbox"); ed.setAttribute("aria-multiline", "true");
    ed.addEventListener("paste", e => { e.preventDefault(); const t = (e.clipboardData || window.clipboardData).getData("text/plain"); document.execCommand("insertText", false, t); });

    function aplicar() {
        ed.style.fontFamily = `'${P.font}', ${gen(P.font)}`; ed.style.fontSize = P.size + "pt";
        ed.style.lineHeight = P.lh; ed.style.textAlign = P.align;
    }

    /* ---- barra ---- */
    const bar = document.createElement("div"); bar.id = "esm-ed-bar";
    const sel = (id, titulo, opts, val) => `<select id="${id}" title="${titulo}">${opts.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${v}"${String(v) === String(val) ? " selected" : ""}>${t}</option>`; }).join("")}</select>`;
    const btn = (id, ico, titulo) => `<button type="button" id="${id}" title="${titulo}" aria-label="${titulo}"><i class="fa-solid ${ico}"></i></button>`;
    bar.innerHTML =
        sel("ed-font", "Tipo de fuente", FUENTES, P.font) + sel("ed-size", "Tamaño (pt)", TAMANOS, P.size) + `<span class="sep"></span>` +
        btn("ed-b", "fa-bold", "Negrita (texto seleccionado)") + btn("ed-i", "fa-italic", "Cursiva (texto seleccionado)") + btn("ed-u", "fa-underline", "Subrayado (texto seleccionado)") + `<span class="sep"></span>` +
        btn("ed-left", "fa-align-left", "Alinear a la izquierda") + btn("ed-center", "fa-align-center", "Centrar") + btn("ed-right", "fa-align-right", "Alinear a la derecha") + btn("ed-justify", "fa-align-justify", "Justificar") + `<span class="sep"></span>` +
        `<i class="fa-solid fa-arrows-up-down ico" title="Espacio entre líneas"></i>` + sel("ed-lh", "Espacio entre líneas", INTER, P.lh) + `<span class="sep"></span>` +
        btn("ed-undo", "fa-rotate-left", "Deshacer") + btn("ed-redo", "fa-rotate-right", "Rehacer") + btn("ed-reset", "fa-eraser", "Restablecer formato predeterminado");
    ed.before(bar);
    const $ = id => bar.querySelector("#" + id);
    const marcarAlin = () => ["left", "center", "right", "justify"].forEach(a => $("ed-" + a).classList.toggle("on", P.align === a));
    const marcarEst = () => ["b", "i", "u"].forEach(k => { try { $("ed-" + k).classList.toggle("on", document.queryCommandState({ b: "bold", i: "italic", u: "underline" }[k])); } catch (e) {} });
    $("ed-font").onchange = e => { P.font = e.target.value; guardar(); aplicar(); };
    $("ed-size").onchange = e => { P.size = +e.target.value; guardar(); aplicar(); };
    $("ed-lh").onchange = e => { P.lh = e.target.value; guardar(); aplicar(); };
    ["left", "center", "right", "justify"].forEach(a => $("ed-" + a).onclick = () => { P.align = a; guardar(); aplicar(); marcarAlin(); });
    const cmd = (id, c) => { const b = $(id); b.onmousedown = e => e.preventDefault(); b.onclick = () => { ed.focus(); document.execCommand(c); ed.dispatchEvent(new Event("input")); marcarEst(); }; };
    cmd("ed-b", "bold"); cmd("ed-i", "italic"); cmd("ed-u", "underline"); cmd("ed-undo", "undo"); cmd("ed-redo", "redo");
    $("ed-reset").onclick = () => { if (!confirm("¿Restablecer fuente, tamaño, alineación e interlineado?")) return; P = Object.assign({}, DEF); guardar(); aplicar(); marcarAlin(); $("ed-font").value = P.font; $("ed-size").value = P.size; $("ed-lh").value = P.lh; };
    document.addEventListener("selectionchange", () => { if (document.activeElement === ed) marcarEst(); });
    aplicar(); marcarAlin();
    /* La configuración "Tamaño del informe" del menú no debe pisar el tamaño elegido en la barra. */
    new MutationObserver(() => { if (ed.style.fontSize !== P.size + "pt") ed.style.fontSize = P.size + "pt"; }).observe(ed, { attributes: true, attributeFilter: ["style"] });

    /* ---- copiar con el formato de la hoja ---- */
    window.copyReportToClipboard = async function () {
        const env = window.ESM_envolver || (x => x), plano = ed.value, t = env(plano);
        const cuerpo = t === plano ? ed.innerHTML : htmlDe(t);
        const html = `<div style="${estilo()}">${cuerpo}</div>`;
        try {
            await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type: "text/html" }), "text/plain": new Blob([t], { type: "text/plain" }) })]);
        } catch (e) {
            const d = document.createElement("div"); d.contentEditable = "true"; d.style.cssText = "position:fixed;left:-9999px;top:0"; d.innerHTML = html; document.body.appendChild(d);
            const r = document.createRange(); r.selectNodeContents(d); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand("copy"); s.removeAllRanges(); d.remove();
        }
        if (window.showToast) showToast("Informe copiado con formato");
    };
})();
