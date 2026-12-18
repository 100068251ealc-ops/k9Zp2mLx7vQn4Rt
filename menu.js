/* MENÚ, CONFIGURACIÓN, ASISTENTE DE PATOLOGÍAS Y REGISTRO DE ACCESOS (Fase 1). */
(function () {
    const $ = id => document.getElementById(id);
    const el = (t, p, h) => { const e = document.createElement(t); if (p) Object.assign(e, p); if (h) e.innerHTML = h; return e; };
    const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
    const cfgGet = () => ESM.J("esm_cfg", {});
    const cfgSet = c => localStorage.setItem("esm_cfg", JSON.stringify(c));
    const FUENTES = { inter: 'Inter,system-ui,sans-serif', roboto: 'Roboto,system-ui,sans-serif', arial: 'Arial,Helvetica,sans-serif', system: 'system-ui,-apple-system,"Segoe UI",sans-serif', fira: '"Fira Code",ui-monospace,Menlo,Consolas,monospace' };
    const TAM = { s: 14, m: 16, g: 18, xg: 20 };

    // ---------- Aplicar configuración ----------
    function modoAuto(c) { const h = new Date().getHours(); return c.modo === "noche" || (c.modo === "auto" && (h >= 19 || h < 6)); }
    function aplicarCfg() {
        const c = cfgGet();
        if (typeof currentStudyId !== "undefined") aplicarTema(currentStudyId);
        if (c.modo) document.documentElement.classList.toggle("oscuro", modoAuto(c));
        document.body.style.fontFamily = FUENTES[c.fuente] || "";
        document.documentElement.style.fontSize = (TAM[c.tam] || 16) + "px";
        const ri = $("report-output"); if (ri) ri.style.fontSize = c.tamInf ? TAM[c.tamInf] + "px" : "";
        const img = document.querySelector("header img"); if (img) img.src = c.logo || "logo.png";
        const h1 = document.querySelector("header h1");
        if (h1) { let i = $("esm-inst"); if (!i) { i = el("div", { id: "esm-inst" }); h1.parentElement.after(i); } i.textContent = (c.inst && c.inst.nombre) || ""; }
    }
    setInterval(() => { const c = cfgGet(); if (c.modo === "auto") aplicarCfg(); }, 300000);
    window.ESM_envolver = function (t) {
        const c = cfgGet(); let pre = "", post = "";
        if (c.encInst && c.inst && c.inst.nombre) pre += c.inst.nombre.toUpperCase() + "\n";
        if (c.paciente && c.pac && (c.pac.nombre || c.pac.id || c.pac.ars)) pre += `PACIENTE: ${c.pac.nombre || ""}${c.pac.id ? " | ID: " + c.pac.id : ""}${c.pac.ars ? " | ARS: " + c.pac.ars : ""}\n`;
        if (pre) pre += "\n";
        const m = c.medico || {};
        if (c.pie && m.nombre) post = `\n\nDR(A). ${m.nombre.toUpperCase()}${m.esp ? "\n" + m.esp.toUpperCase() : ""}${m.exeq ? "\nEXEQUATUR: " + m.exeq : ""}`;
        return pre + (window.ESM_formConcl ? ESM_formConcl(t) : t) + post;
    };

    // ---------- Modal ----------
    function modal(titulo, cuerpo) {
        const o = el("div", { className: "esm-modal" }), c = el("div", { className: "esm-caja" });
        const x = el("button", { type: "button", className: "esm-x", textContent: "×", onclick: () => o.remove() });
        c.append(el("div", { className: "esm-mh" }, `<b>${titulo}</b>`), cuerpo); c.firstChild.append(x);
        o.append(c); o.onclick = e => { if (e.target === o) o.remove(); }; document.body.append(o); return o;
    }
    function subirImg(file, max, cb) {
        const r = new FileReader();
        r.onload = () => { const i = new Image(); i.onload = () => { const k = Math.min(1, max / Math.max(i.width, i.height)), cv = el("canvas"); cv.width = i.width * k; cv.height = i.height * k; cv.getContext("2d").drawImage(i, 0, 0, cv.width, cv.height); cb(cv.toDataURL("image/png")); }; i.src = r.result; };
        r.readAsDataURL(file);
    }

    // ---------- Configuración ----------
    function abrirConfig() {
        const c = cfgGet(), m = c.medico || {}, i = c.inst || {}, p = c.pac || {}, a = c.atajos || { copiar: "C", limpiar: "L" };
        const sel = (k, ops, v) => `<select data-k="${k}">${ops.map(([x, t]) => `<option value="${x}"${x === v ? " selected" : ""}>${t}</option>`).join("")}</select>`;
        const b = el("div", { className: "esm-cuerpo" }, `
          <h4>Apariencia</h4>
          <label>Tema de color</label>${sel("tema", [["auto", "Automático por estudio"], ["azul", "Azul clínico"], ["verde", "Verde quirúrgico"], ["gris", "Gris oscuro"], ["violeta", "Violeta médico"], ["carbon", "Carbón profesional"]], c.tema || "auto")}
          <label>Modo</label>${sel("modo", [["dia", "Día"], ["noche", "Noche"], ["auto", "Automático (19:00–6:00)"]], c.modo || "dia")}
          <label>Tipografía</label>${sel("fuente", [["inter", "Inter"], ["roboto", "Roboto"], ["arial", "Arial"], ["system", "System-UI"], ["fira", "Fira Code (datos precisos)"]], c.fuente || "inter")}
          <label>Tamaño de la interfaz</label>${sel("tam", [["s", "Pequeño"], ["m", "Mediano"], ["g", "Grande"], ["xg", "Extra grande"]], c.tam || "m")}
          <label>Unidad de medidas (campos e informe)</label>${sel("unidad", [["mm", "Milímetros (mm)"], ["cm", "Centímetros (cm)"]], c.unidad || "mm")}
          <label>Tamaño del informe</label>${sel("tamInf", [["", "Igual que la interfaz"], ["s", "Pequeño"], ["m", "Mediano"], ["g", "Grande"], ["xg", "Extra grande"]], c.tamInf || "")}
          <h4>Perfil del médico</h4>
          <input data-k="medico.nombre" placeholder="Nombre" value="${esc(m.nombre)}"><input data-k="medico.exeq" placeholder="Exequátur" value="${esc(m.exeq)}"><input data-k="medico.esp" placeholder="Especialidad" value="${esc(m.esp)}">
          <label>Firma digitalizada (imagen)</label><input type="file" accept="image/*" id="cf-firma">${c.firma ? `<img src="${c.firma}" class="esm-prev">` : ""}
          <label class="esm-chk"><input type="checkbox" data-k="pie"${c.pie ? " checked" : ""}> Añadir nombre, especialidad y exequátur al final del informe copiado</label>
          <h4>Institución</h4>
          <input data-k="inst.nombre" placeholder="Nombre del centro médico" value="${esc(i.nombre)}"><label>Logo del centro (reemplaza el del encabezado)</label><input type="file" accept="image/*" id="cf-logo">
          <label class="esm-chk"><input type="checkbox" data-k="encInst"${c.encInst ? " checked" : ""}> Incluir la institución al inicio del informe copiado</label>
          <h4>Datos del paciente (opcional)</h4>
          <label class="esm-chk"><input type="checkbox" data-k="paciente"${c.paciente ? " checked" : ""}> Añadir datos del paciente al informe copiado</label>
          <input data-k="pac.nombre" placeholder="Nombre del paciente" value="${esc(p.nombre)}"><input data-k="pac.id" placeholder="ID / Cédula" value="${esc(p.id)}"><input data-k="pac.ars" placeholder="ARS" value="${esc(p.ars)}">
          <h4>Atajos de teclado (Ctrl + Alt + letra)</h4>
          <div class="esm-fila"><span>Copiar informe</span><input data-k="atajos.copiar" maxlength="1" value="${esc(a.copiar)}"><span>Limpiar estudio</span><input data-k="atajos.limpiar" maxlength="1" value="${esc(a.limpiar)}"></div>`);
        b.addEventListener("input", e => {
            const k = e.target.dataset.k; if (!k) return;
            const cc = cfgGet(), v = e.target.type === "checkbox" ? e.target.checked : e.target.value, ks = k.split(".");
            if (k === "unidad" && window.esmConvertirMedidas) esmConvertirMedidas(cc.unidad || "mm", v);
            if (ks.length === 1) cc[k] = v; else { cc[ks[0]] = cc[ks[0]] || {}; cc[ks[0]][ks[1]] = ks[0] === "atajos" ? String(v).toUpperCase() : v; }
            cfgSet(cc); aplicarCfg(); if (k === "unidad" && window.esmRefrescarMedidas) esmRefrescarMedidas();
        });
        b.querySelector("#cf-firma").onchange = e => e.target.files[0] && subirImg(e.target.files[0], 400, d => { const cc = cfgGet(); cc.firma = d; cfgSet(cc); showToast("Firma guardada"); });
        b.querySelector("#cf-logo").onchange = e => e.target.files[0] && subirImg(e.target.files[0], 160, d => { const cc = cfgGet(); cc.logo = d; cfgSet(cc); aplicarCfg(); });
        b.append(el("h4", null, "Mi cuenta"), el("button", { type: "button", className: "esm-btn-p", textContent: "Cambiar mi contraseña", onclick: () => REG.pw && REG.pw() }));
        modal("⚙ Configuración", b);
    }

    // ---------- Asistente: añadir patología ----------
    function abrirAsistente() {
        const nombres = k => k.replace(/_/g, " ").toUpperCase();
        const b = el("div", { className: "esm-cuerpo" }, `
          <label>1. Tipo de informe sonográfico</label><select id="as-est">${Object.values(sonoDB).map(m => `<option value="${m.id}"${m.id === currentStudyId ? " selected" : ""}>${esc(m.title)}</option>`).join("")}</select>
          <label>2. Órgano / sección que se modifica</label><select id="as-sec"></select>
          <label>Texto normal actual (se reemplazará)</label><div id="as-norm" class="esm-norm"></div>
          <label>3. Nombre de la patología</label><input id="as-nom" placeholder="Ej.: Quiste simple">
          <label>Categoría (opcional)</label><input id="as-cat" placeholder="Ej.: Hígado">
          <label>4. Descripción patológica (sustituye el texto normal)</label><textarea id="as-desc" rows="4" placeholder="Usa {variables} para medidas, ej.: lesión de {les_mm} mm"></textarea>
          <label>5. Conclusión / impresión diagnóstica</label><textarea id="as-conc" rows="2"></textarea>
          <label>Medidas nuevas (opcional): id:Etiqueta, separadas por coma</label><input id="as-med" placeholder="les_mm:Lesión (mm), prof:Profundidad (mm)">
          <button type="button" id="as-ok" class="esm-btn-p">Guardar en el banco de datos</button>`);
        const llenar = () => {
            const m = sonoDB[b.querySelector("#as-est").value], s = b.querySelector("#as-sec");
            s.innerHTML = Object.keys(m.normalSections).filter(k => !["header", "tecnica", "conclusionDefault"].includes(k)).map(k => `<option value="${k}">${nombres(k)}</option>`).join("");
            norm();
        };
        const norm = () => { const m = sonoDB[b.querySelector("#as-est").value]; b.querySelector("#as-norm").textContent = m.normalSections[b.querySelector("#as-sec").value] || ""; };
        b.querySelector("#as-est").onchange = llenar; b.querySelector("#as-sec").onchange = norm;
        b.querySelector("#as-ok").onclick = () => {
            const q = id => b.querySelector(id).value.trim(), est = q("#as-est"), sec = q("#as-sec"), nom = q("#as-nom"), desc = q("#as-desc");
            if (!nom || !desc) { showToast("Falta el nombre o la descripción"); return; }
            const m = sonoDB[est];
            q("#as-med").split(",").map(x => x.trim()).filter(Boolean).forEach(x => {
                const [id, ...r] = x.split(":"), cid = id.trim().replace(/\W/g, "_");
                if (cid && !m.measurements.some(y => y.id === cid)) m.measurements.push({ id: cid, label: r.join(":").trim() || cid, default: "" });
            });
            m.findings.push({ id: "usr_" + Date.now().toString(36), category: q("#as-cat") || nombres(sec), label: nom, type: "checkbox", replacesKey: sec, textActive: desc, conclusionText: q("#as-conc") });
            persistDatabase(); ESM.audit("Añadió patología «" + nom + "» en " + m.title);
            if (est === currentStudyId) { renderFindingsUI(); renderMeasurementsUI(); compileReportText(); }
            showToast("Patología añadida a " + m.title);
            b.querySelector("#as-nom").value = b.querySelector("#as-desc").value = b.querySelector("#as-conc").value = b.querySelector("#as-med").value = "";
        };
        llenar(); modal("➕ Añadir patología", b);
    }

    // ---------- Registro de accesos ----------
    function abrirAccesos() {
        const l = ESM.J("esm_accesos", []).slice().reverse().slice(0, 60);
        const f = t => new Date(t).toLocaleString("es-DO", { dateStyle: "short", timeStyle: "short" });
        modal("👥 Registro de accesos", el("div", { className: "esm-cuerpo" },
            `<table class="esm-tab"><tr><th>Fecha</th><th>Usuario</th><th>Evento</th></tr>${l.map(x => `<tr class="${x.ok ? "" : "mal"}"><td>${f(x.t)}</td><td>${esc(x.u)}</td><td>${esc(x.ev)}</td></tr>`).join("") || "<tr><td colspan=3>Sin registros</td></tr>"}</table>`));
    }
    function cerrarSesion() { const s = ESM.sesion(); if (s) ESM.log(s.u, true, "cierre de sesión"); sessionStorage.removeItem("esm_sesion"); location.reload(); }

    // ---------- Menú ----------
    const REG = { asist: abrirAsistente, config: abrirConfig, accesos: abrirAccesos, salir: cerrarSesion };
    window.ESM_UI = { modal, el, esc, cfgGet, cfgSet, REG };
    window.ESM.audit = ev => { const s = ESM.sesion() || {}, l = ESM.J("esm_auditoria", []); l.push({ u: s.u || "?", ev, t: new Date().toISOString() }); localStorage.setItem("esm_auditoria", JSON.stringify(l.slice(-300))); };
    const B = ["maestro", "medico"], M = ["maestro"];
    const MENU = [
        ["Banco de datos", [["➕", "Añadir patología", "asist", B], ["📝", "Editor de plantillas base", "plant", B], ["🧩", "Gestor de hallazgos y variables", "gestor", B], ["💾", "Respaldo / restaurar", "resp", B]]],
        ["Herramientas", [["🧮", "Calculadoras", "calc"], ["📊", "Clasificaciones (FIGO, Bosniak, O-RADS)", "clasif"], ["✍️", "Conclusión automática", "concl"], ["📄", "Texto plano para RIS/PACS", "plano"]]],
        ["Sistema", [["⚙️", "Configuración", "config"], ["🔐", "Cambiar mi contraseña", "pw"], ["👥", "Registro de accesos", "accesos", M], ["🔑", "Gestión de usuarios", "usuarios", M], ["🧾", "Auditoría de cambios", "audit", M], ["🕘", "Historial de la sesión", "hist"], ["💬", "Hablar con ANDY", "andy"], ["❓", "Guía rápida", "guia"], ["⬇️", "Descargar app en un solo archivo", "unico"], ["🚪", "Cerrar sesión", "salir"]]]
    ];
    function construirMenu() {
        const tools = document.querySelector("header > div:last-child"); if (!tools || $("esm-menu-btn")) return;
        const btn = el("button", { type: "button", id: "esm-menu-btn", className: "esm-btn", textContent: "☰ Menú" });
        const pan = el("div", { id: "esm-menu" });
        const s = ESM.sesion() || {};
        pan.append(el("div", { className: "esm-usr" }, `Sesión: <b>${esc(s.nombre || s.u || "")}</b> · ${esc(s.rol || "")}`));
        MENU.forEach(([g, items]) => {
            pan.append(el("div", { className: "esm-g" }, g));
            items.forEach(([ic, t, key, roles]) => {
                if (roles && !roles.includes(s.rol)) return;
                const b = el("button", { type: "button", className: "esm-it" }, `${ic} ${t}`);
                b.onclick = () => { pan.classList.remove("on"); const fn = REG[key]; if (fn) fn(); else showToast("No disponible"); };
                pan.append(b);
            });
        });
        btn.onclick = e => { e.stopPropagation(); pan.classList.toggle("on"); };
        document.addEventListener("click", () => pan.classList.remove("on"));
        tools.prepend(btn); document.body.append(pan);
    }
    document.addEventListener("keydown", e => {
        if (!(e.ctrlKey && e.altKey)) return;
        const a = cfgGet().atajos || { copiar: "C", limpiar: "L" }, k = e.key.toUpperCase();
        if (k === a.copiar) { e.preventDefault(); copyReportToClipboard(); }
        else if (k === a.limpiar && typeof resetCurrentStudyToNormal === "function") { e.preventDefault(); resetCurrentStudyToNormal(); }
    });
    document.addEventListener("DOMContentLoaded", () => { construirMenu(); setTimeout(aplicarCfg, 0); });
    window.ESM_alEntrar = () => { const m = $("esm-menu"); if (m) m.remove(); const b = $("esm-menu-btn"); if (b) b.remove(); construirMenu(); };
})();
