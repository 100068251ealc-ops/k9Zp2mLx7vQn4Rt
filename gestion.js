/* FASE 3: plantillas, gestor de hallazgos, respaldo, usuarios, auditoría, historial, guía y descarga. */
(function () {
    const { modal, el, esc, REG } = ESM_UI, $ = id => document.getElementById(id), fmt = t => new Date(t).toLocaleString("es-DO", { dateStyle: "short", timeStyle: "short" });
    const sel = () => `<select id="g-e">${Object.values(sonoDB).map(m => `<option value="${m.id}"${m.id === currentStudyId ? " selected" : ""}>${esc(m.title)}</option>`).join("")}</select>`;
    const refrescar = est => { persistDatabase(); if (est === currentStudyId) { renderFindingsUI(); renderMeasurementsUI(); compileReportText(); } };
    const descargar = (nombre, texto, tipo) => { const a = el("a", { href: URL.createObjectURL(new Blob([texto], { type: tipo })), download: nombre }); document.body.append(a); a.click(); a.remove(); };
    // ---- Historial de la sesión ----
    const hist = () => { try { return JSON.parse(sessionStorage.getItem("esm_hist")) || []; } catch (e) { return []; } };
    const _copy = window.copyReportToClipboard;
    window.copyReportToClipboard = function () {
        const h = hist(); try { h.push({ t: new Date().toISOString(), e: sonoDB[currentStudyId].title, x: $("report-output").value }); sessionStorage.setItem("esm_hist", JSON.stringify(h.slice(-30))); } catch (e) {}
        return _copy();
    };
    REG.hist = () => {
        const b = el("div", { className: "esm-cuerpo" }, hist().slice().reverse().map((h, i) => `<div class="esm-row"><span><b>${esc(h.e)}</b> · ${fmt(h.t)}</span><button class="esm-btn" data-i="${i}">Copiar</button></div>`).join("") || "Aún no has copiado informes en esta sesión.");
        const l = hist().slice().reverse();
        b.onclick = e => { const i = e.target.dataset.i; if (i !== undefined) copiarRico(l[i].x).then(() => showToast("Informe copiado")); };
        modal("🕘 Historial de la sesión", b);
    };
    // ---- Editor de plantillas ----
    REG.plant = () => {
        const b = el("div", { className: "esm-cuerpo" }, `<label>Estudio</label>${sel()}<label>Sección (incluye TECNICA y conclusión normal)</label><select id="p-s"></select><textarea id="p-t" rows="6"></textarea><button type="button" class="esm-btn-p" id="p-g">Guardar plantilla</button><button type="button" class="esm-btn" id="p-f" style="margin-top:8px">Restaurar esta sección de fábrica</button>`);
        const ll = () => { const m = sonoDB[$("g-e").value]; $("p-s").innerHTML = Object.keys(m.normalSections).map(k => `<option>${k}</option>`).join(""); tx(); };
        const tx = () => { $("p-t").value = sonoDB[$("g-e").value].normalSections[$("p-s").value] || ""; };
        modal("📝 Editor de plantillas base", b); ll();
        $("g-e").onchange = ll; $("p-s").onchange = tx;
        $("p-g").onclick = () => { const e = $("g-e").value; sonoDB[e].normalSections[$("p-s").value] = $("p-t").value; ESM.audit(`Editó plantilla ${$("p-s").value} de ${sonoDB[e].title}`); refrescar(e); showToast("Plantilla guardada"); };
        $("p-f").onclick = () => { const e = $("g-e").value, f = FACTORY_SONO_MODULES[e]; if (f && f.normalSections[$("p-s").value] !== undefined) { $("p-t").value = f.normalSections[$("p-s").value]; $("p-g").click(); } else showToast("No hay valor de fábrica"); };
    };
    // ---- Gestor de hallazgos y variables ----
    REG.gestor = () => {
        const b = el("div", { className: "esm-cuerpo" }, `<label>Estudio</label>${sel()}<div id="g-f"></div>`);
        let ed = null;
        const pintar = () => {
            const m = sonoDB[$("g-e").value], c = $("g-f");
            c.innerHTML = `<h4>Hallazgos (${m.findings.length})</h4>` + m.findings.map((f, i) => `<div class="esm-row"><span>${esc(f.label)} <small style="color:#94a3b8">${esc(f.category || "")}</small></span><button class="esm-btn" data-ed="${i}">✏️</button><button class="esm-btn" data-del="${i}">🗑</button></div>`).join("")
                + `<div id="g-ed"></div><h4>Variables (medidas)</h4>` + m.measurements.map((x, i) => `<div class="esm-row"><span><b>{${esc(x.id)}}</b> · ${esc(x.label)}</span><button class="esm-btn" data-dm="${i}">🗑</button></div>`).join("")
                + `<input id="g-nm" placeholder="id:Etiqueta (ej. les_mm:Lesión (mm))"><button class="esm-btn-p" id="g-am">Agregar variable</button>`;
            if (ed !== null) { const f = m.findings[ed]; $("g-ed").innerHTML = `<div class="esm-norm"><label>Nombre</label><input id="e-n" value="${esc(f.label)}"><label>Categoría</label><input id="e-c" value="${esc(f.category)}">${f.type === "checkbox" ? `<label>Descripción</label><textarea id="e-d" rows="4">${esc(f.textActive)}</textarea><label>Conclusión</label><textarea id="e-k" rows="2">${esc(f.conclusionText)}</textarea>` : "<p>Hallazgo con opciones: solo nombre y categoría.</p>"}<button class="esm-btn-p" id="e-g">Guardar cambios</button></div>`; }
        };
        b.onclick = e => {
            const t = e.target, m = sonoDB[$("g-e").value], est = $("g-e").value;
            if (t.dataset.ed !== undefined) { ed = +t.dataset.ed; pintar(); }
            else if (t.dataset.del !== undefined && confirm("¿Eliminar este hallazgo?")) { ESM.audit(`Eliminó hallazgo «${m.findings[t.dataset.del].label}» de ${m.title}`); m.findings.splice(+t.dataset.del, 1); ed = null; refrescar(est); pintar(); }
            else if (t.dataset.dm !== undefined && confirm("¿Eliminar esta variable?")) { ESM.audit(`Eliminó variable ${m.measurements[t.dataset.dm].id} de ${m.title}`); m.measurements.splice(+t.dataset.dm, 1); refrescar(est); pintar(); }
            else if (t.id === "e-g") { const f = m.findings[ed]; f.label = $("e-n").value; f.category = $("e-c").value; if (f.type === "checkbox") { f.textActive = $("e-d").value; f.conclusionText = $("e-k").value; } ESM.audit(`Editó hallazgo «${f.label}» de ${m.title}`); ed = null; refrescar(est); pintar(); showToast("Cambios guardados"); }
            else if (t.id === "g-am") { const [id, ...r] = $("g-nm").value.split(":"), cid = id.trim().replace(/\W/g, "_"); if (cid && !m.measurements.some(x => x.id === cid)) { m.measurements.push({ id: cid, label: r.join(":").trim() || cid, default: "" }); ESM.audit(`Creó variable ${cid} en ${m.title}`); refrescar(est); pintar(); } }
        };
        b.addEventListener("change", e => { if (e.target.id === "g-e") { ed = null; pintar(); } });
        modal("🧩 Gestor de hallazgos y variables", b); pintar();
    };
    // ---- Respaldo ----
    REG.resp = () => {
        const b = el("div", { className: "esm-cuerpo" }, `<button class="esm-btn-p" id="r-x">Exportar respaldo (.json)</button><label>Importar respaldo</label><input type="file" accept=".json" id="r-i"><button class="esm-btn" id="r-r" style="margin-top:14px">Restaurar valores de fábrica</button>`);
        b.querySelector("#r-x").onclick = () => { descargar(`respaldo_sonoreport_${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(sonoDB, null, 2), "application/json"); ESM.audit("Exportó respaldo"); };
        b.querySelector("#r-i").onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const p = JSON.parse(r.result); if (!Object.values(p).some(m => m && m.normalSections && m.findings)) throw 0; if (!confirm("Esto reemplaza el banco de datos actual. ¿Continuar?")) return; sonoDB = p; mergeFactoryModules(); ESM.audit("Importó respaldo"); location.reload(); } catch (x) { showToast("Archivo no válido"); } }; r.readAsText(f); };
        b.querySelector("#r-r").onclick = () => { if (confirm("Se perderán tus patologías y cambios. ¿Restaurar valores de fábrica?")) { ESM.audit("Restauró valores de fábrica"); localStorage.removeItem(CONFIG.claveAlmacen); location.reload(); } };
        modal("💾 Respaldo y restauración", b);
    };
    // ---- Usuarios (solo maestro) ----
    REG.usuarios = () => {
        const b = el("div", { className: "esm-cuerpo" }), pintar = () => {
            const u = ESM.usuarios();
            b.innerHTML = u.map((x, i) => `<div class="esm-row"><span><b>${esc(x.nombre)}</b> (${esc(x.u)}) · ${esc(x.rol)}${x.activo === false ? " · <i>inactivo</i>" : ""}</span>${x.rol === "maestro" ? "" : `<button class="esm-btn" data-a="pw" data-i="${i}">Clave</button><button class="esm-btn" data-a="on" data-i="${i}">${x.activo === false ? "Activar" : "Desactivar"}</button><button class="esm-btn" data-a="del" data-i="${i}">🗑</button>`}</div>`).join("")
                + `<h4>Nuevo usuario</h4><input id="u-n" placeholder="Nombre"><input id="u-u" placeholder="Usuario" autocapitalize="none"><input id="u-p" type="password" placeholder="Contraseña"><select id="u-r"><option value="medico">Médico (edita banco de datos)</option><option value="residente">Residente (usa herramientas)</option><option value="auxiliar">Auxiliar (solo uso)</option></select><button class="esm-btn-p" id="u-g">Crear usuario</button>`;
        };
        b.onclick = e => {
            const t = e.target, u = ESM.usuarios(), g = () => localStorage.setItem("esm_usuarios", JSON.stringify(u));
            if (t.id === "u-g") { const n = $("u-n").value.trim(), n2 = $("u-u").value.trim(), p = $("u-p").value; if (!n || !n2 || p.length < 4) { showToast("Completa nombre, usuario y clave (mín. 4)"); return; } if (u.some(x => x.u.toLowerCase() === n2.toLowerCase())) { showToast("Ese usuario ya existe"); return; } u.push({ u: n2, nombre: n, rol: $("u-r").value, h: ESM.hashear(n2, p), activo: true }); g(); ESM.audit("Creó usuario " + n2); pintar(); return; }
            const i = t.dataset.i; if (i === undefined) return; const x = u[i];
            if (t.dataset.a === "pw") { const p = prompt("Nueva contraseña para " + x.u); if (p && p.length >= 4) { x.h = ESM.hashear(x.u, p); g(); ESM.audit("Cambió clave de " + x.u); showToast("Clave actualizada"); } }
            else if (t.dataset.a === "on") { x.activo = x.activo === false; g(); ESM.audit((x.activo ? "Activó " : "Desactivó ") + x.u); pintar(); }
            else if (t.dataset.a === "del" && confirm("¿Eliminar a " + x.u + "?")) { u.splice(i, 1); g(); ESM.audit("Eliminó usuario " + x.u); pintar(); }
        };
        pintar(); modal("🔑 Gestión de usuarios", b);
    };
    // ---- Auditoría ----
    REG.audit = () => modal("🧾 Auditoría de cambios", el("div", { className: "esm-cuerpo" }, `<table class="esm-tab"><tr><th>Fecha</th><th>Usuario</th><th>Cambio</th></tr>${ESM.J("esm_auditoria", []).slice().reverse().slice(0, 80).map(x => `<tr><td>${fmt(x.t)}</td><td>${esc(x.u)}</td><td>${esc(x.ev)}</td></tr>`).join("") || "<tr><td colspan=3>Sin cambios registrados</td></tr>"}</table>`));
    // ---- Cambiar mi contraseña ----
    REG.pw = () => {
        const b = el("div", { className: "esm-cuerpo" }, `<label>Contraseña actual</label><input type="password" id="w-a" autocomplete="current-password"><label>Nueva contraseña (mín. 4 caracteres)</label><input type="password" id="w-n" autocomplete="new-password"><label>Repetir nueva contraseña</label><input type="password" id="w-r" autocomplete="new-password"><div id="w-e" style="color:#dc2626;font-size:12px;font-weight:600;min-height:16px"></div><button type="button" class="esm-btn-p" id="w-g">Cambiar contraseña</button>`);
        const o = modal("🔐 Cambiar mi contraseña", b);
        b.querySelector("#w-g").onclick = () => {
            const s = ESM.sesion() || {}, us = ESM.usuarios(), u = us.find(x => x.u === s.u), e = m => b.querySelector("#w-e").textContent = m;
            if (!u || u.h !== ESM.hashear(u.u, b.querySelector("#w-a").value)) return e("La contraseña actual no es correcta");
            const n = b.querySelector("#w-n").value; if (n.length < 4) return e("La nueva contraseña es muy corta");
            if (n !== b.querySelector("#w-r").value) return e("Las contraseñas nuevas no coinciden");
            u.h = ESM.hashear(u.u, n); localStorage.setItem("esm_usuarios", JSON.stringify(us)); ESM.audit("Cambió su contraseña"); o.remove(); showToast("Contraseña actualizada");
        };
    };
    // ---- Guía ----
    REG.guia = () => modal("❓ Guía rápida", el("div", { className: "esm-cuerpo" }, `<h4>Variables dinámicas</h4><p style="font-size:12px">Escribe <b>{nombre}</b> dentro de un texto y se reemplaza por la medida del mismo nombre, por ejemplo <b>lesión de {les_mm} mm</b>. Si la medida queda vacía, esa frase no aparece en el informe.</p>
        <h4>Cómo se arma el informe</h4><p style="font-size:12px">Cada estudio tiene secciones con texto normal. Al marcar un hallazgo, reemplaza el texto de su sección y suma su conclusión.</p>
        <h4>Medidas con aviso</h4><p style="font-size:12px">Si una medida sale del rango normal aparece un aviso con la patología sugerida. Los rangos se editan en <b>datos/rangos.js</b>.</p>
        <h4>Atajos</h4><p style="font-size:12px">Ctrl + Alt + C copia el informe; Ctrl + Alt + L limpia el estudio (se cambian en Configuración).</p>
        <h4>Copiar</h4><p style="font-size:12px">Copiar mantiene la negrita de TECNICA e IMPRESION DIAGNOSTICA. Para RIS/PACS sin formato usa <b>Texto plano</b>.</p>`));
    // ---- Descargar app en un solo archivo ----
    REG.unico = () => {
        if (!window.ESM_UNICO || !window.__esmFuente) { modal("⬇️ App en un solo archivo", el("div", { className: "esm-cuerpo" }, "<p style='font-size:13px'>Abre el archivo <b>Esmayanson_SonoReport_unico.html</b> (incluido en esta carpeta). Desde esa versión este botón descarga una copia autónoma actualizada.</p>")); return; }
        descargar("Esmayanson_SonoReport_unico.html", window.__esmFuente, "text/html"); ESM.audit("Descargó la app en un solo archivo");
    };
})();
