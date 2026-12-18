/* PANEL DE ANDY: Analizar lesión, Seleccionar órgano, Clasificaciones, Generador de informes, Biblioteca e Historial.
   Interfaz separada del motor (andy_motor.js) y de los catálogos (datos/andy/catalogo/). */
(function () {
    const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
    const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
    const J = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
    const MODS = {}; window.registrarModulo = m => { MODS[m.id] = m; };
    let APUNTES = null; window.registrarApuntes = a => { APUNTES = a; };
    const M = window.AndyMotor;
    const ORG = [["mama", "Mama", "🎀", ["Mama"]], ["tiroides", "Tiroides", "🦋", ["Tiroides"]], ["abdomen", "Abdomen", "🫀", ["Abdomen"]], ["higado", "Hígado", "🟤", ["Abdomen"]], ["vesicula", "Vesícula y vías biliares", "🍐", ["Abdomen"]],
        ["rinones", "Riñones", "💧", ["Riñón"]], ["pelvis", "Pelvis", "🔹", ["Próstata"]], ["utero", "Útero y ovarios", "🌸", ["Útero", "Ovarios"]], ["obstetricia", "Obstetricia", "🤰", ["Obstetricia"]],
        ["testiculos", "Testículos", "🔎", ["Testículo"]], ["vascular", "Sistema vascular y Doppler", "🩸", ["Doppler"]], ["msk", "Musculoesquelético", "💪", ["Músculo-esquelético"]], ["blandas", "Partes blandas", "🩹", ["Partes blandas"]]];
    const TRO = { TR1: "TR1 (benigno)", TR2: "TR2 (no sospechoso)", TR3: "TR3 (levemente sospechoso)", TR4: "TR4 (moderadamente sospechoso)", TR5: "TR5 (altamente sospechoso)" };
    let pila = [], S = { sel: {}, ult: null };
    const U = () => (window.esmUnidad ? esmUnidad() : "mm");
    const ev = (m, s) => { const e = Object.assign({}, s, { _u: U() }); if (e.dim && U() === "cm") { const v = parseFloat(String(e.dim).replace(",", ".")); if (v > 0) e.dim = String(Math.round(v * 100) / 10); } return M.evaluar(m, e); };
    const bub = h => el("div", "andy-b a", h);
    const btn = (h, c, f) => { const b = el("button", c, h); b.type = "button"; b.onclick = f; return b; };
    const ir = (v, d) => { pila.push({ v, d: d || {} }); window.AndyRender(); };
    const guiados = areas => Object.values(AndyAPI.temas()).filter(t => areas.includes(t.area));
    const valid = () => J("esm_andy_val", {});
    const user = () => (ESM.sesion() || {}).u || "";

    function cards() {
        const g = el("div", "ap-cards");
        [["🔬", "Analizar lesión", () => ir("organos", { modo: "analizar" })], ["🫀", "Seleccionar órgano", () => ir("organos", {})], ["📊", "Clasificaciones médicas", () => ir("clasif", {})],
            ["📄", "Generador de informes", () => ir("inf", {})], ["📚", "Biblioteca de patologías", () => ir("bib", {})], ["🕘", "Historial de análisis", () => ir("hist", {})]]
            .forEach(([i, t, f]) => g.append(btn(`<span>${i}</span>${t}`, "ap-card", f)));
        return g;
    }
    function organos(b, d) {
        b.append(bub(d.modo === "analizar" ? "¿Qué órgano vas a analizar? 🔬" : "Elige el órgano 🫀"));
        const l = el("div", "andy-ops");
        ORG.forEach(([id, n, ic, areas]) => {
            const dis = MODS[id], gu = guiados(areas).length;
            l.append(btn(`${ic} ${esc(n)} <i>${dis ? "formulario + chat guiado" : gu ? "chat guiado" : "próximamente"}</i>`, "andy-op" + (dis || gu ? "" : " ns"),
                () => { if (d.modo === "analizar" && dis) return abrirForm(id); if (dis || gu) ir("organo", { id }); else showToast("Ese módulo llega en una próxima fase"); }));
        });
        b.append(l);
    }
    function organo(b, d) {
        const o = ORG.find(x => x[0] === d.id), l = el("div", "andy-ops");
        b.append(bub(`<b>${o[2]} ${esc(o[1])}</b><br>¿Qué hacemos?`));
        if (MODS[d.id]) l.append(btn("🔬 Analizar lesión (formulario completo)", "andy-op pri", () => abrirForm(d.id)), btn("📚 Biblioteca de patologías", "andy-op", () => ir("bib", { id: d.id })), btn("📊 Clasificación", "andy-op", () => ir("clasif", { id: d.id })));
        guiados(o[3]).forEach(t => l.append(btn(`💬 ${t.icono || ""} ${esc(t.titulo)}`, "andy-op", () => { pila = []; AndyAPI.empezar(t.id); })));
        b.append(l);
    }
    function abrirForm(id) { S.sel = {}; ir("form", { id }); }
    function form(b, d) {
        const m = MODS[d.id], f = el("div", "ap-form");
        b.append(bub(`<b>${m.icono} Analizar lesión: ${esc(m.nombre)}</b><br><small>Protocolo: ${esc(m.version)}. Lo que no evalúes queda como <i>No evaluado</i> y no cuenta como negativo. * = necesario para clasificar.</small>`));
        m.campos.forEach(c => {
            const w = el("div", "ap-f", `<label>${esc(c.etq.replace("(mm)", "(" + U() + ")"))}${c.req ? " *" : ""}</label>`);
            if (c.tipo === "multi") c.ops.forEach(o => { const lb = el("label", "ap-chk"), ch = el("input"); ch.type = "checkbox"; ch.checked = (S.sel[c.id] || []).includes(o); ch.onchange = () => { const a = S.sel[c.id] || []; S.sel[c.id] = ch.checked ? [...a, o] : a.filter(x => x !== o); }; lb.append(ch, " " + o); w.append(lb); });
            else if (c.tipo === "sel") { const s = el("select", "", "<option>No evaluado</option>" + c.ops.map(o => `<option${S.sel[c.id] === o ? " selected" : ""}>${esc(o)}</option>`).join("")); s.onchange = () => { S.sel[c.id] = s.value; }; w.append(s); }
            else { const i = el("input"); i.type = c.tipo === "num" ? "number" : "text"; i.value = S.sel[c.id] || ""; i.oninput = () => { S.sel[c.id] = i.value; }; w.append(i); }
            f.append(w);
        });
        b.append(f, btn("🔬 Analizar", "andy-op pri", () => {
            const r = ev(m, S.sel), cm = r.cand.filter(x => x.estado === "compatible").map(x => x.ent.nombre);
            const h = J("esm_andy_hist", []); h.unshift({ t: new Date().toISOString(), u: user(), mod: m.id, sel: JSON.parse(JSON.stringify(S.sel)), titulo: (cm.length ? cm.join(", ") : "sin patrón completo") + (r.clasif && r.clasif.txt ? " · " + r.clasif.txt : "") });
            localStorage.setItem("esm_andy_hist", JSON.stringify(h.slice(0, 100))); ir("res", { id: m.id, s: JSON.parse(JSON.stringify(S.sel)) });
        }));
    }
    function aplicarDe(m, s, r) {
        if (m.id === "mama") { const e = r.cand.find(x => x.estado === "compatible" && x.ent.aplicar); if (!s.lado) return showToast("Elige primero la mama (derecha o izquierda)"); if (!e) return showToast("No hay un patrón completamente compatible: no se aplica solo."); return AndyAPI.aplicar(e.ent.aplicar, { lado: s.lado === "Derecha" ? "d" : "i" }); }
        if (m.id === "tiroides") {
            if (!r.clasif || !r.clasif.cat) return showToast("Falta completar el TI-RADS para aplicarlo");
            let t = "Nódulo sólido hipoecoico"; const mu = Array.isArray(s.focos) && s.focos.includes("Focos ecogénicos puntiformes");
            if (s.comp.startsWith("Quístico")) t = "Nódulo quístico"; else if (s.comp === "Espongiforme") t = "Nódulo espongiforme"; else if (s.comp.startsWith("Mixto")) t = "Nódulo mixto (sólido-quístico)";
            else if (mu) t = "Nódulo con microcalcificaciones"; else if (s.eco === "Hiperecoico") t = "Nódulo sólido hiperecoico"; else if (s.eco === "Isoecoico") t = "Nódulo sólido isoecoico";
            return AndyAPI.aplicar({ est: "tiroides", les: ["nod", t, { l: "{lobulo}" }], sel: { id: "tirads", op: TRO[r.clasif.cat] } }, { lobulo: s.lobulo || "" });
        }
    }
    function resv(b, d) {
        const m = MODS[d.id], s = d.s || S.sel, r = ev(m, s); S.ult = { id: m.id, s };
        let h = `<b>🔬 Resultado: ${esc(m.nombre)}</b><p><b>Hallazgos seleccionados</b></p><ul>${r.hechos.map(x => `<li>${esc(x.etq)}: ${esc(x.valor)}</li>`).join("") || "<li>Ninguno</li>"}</ul>`;
        if (r.faltReq.length) h += `<p><b>⚠ Información faltante</b></p><ul>${r.faltReq.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
        if (!r.suficiente) h += `<p>Con menos de ${r.minimo} descriptores principales evaluados no listo patrones: evito concluir sin datos suficientes.</p>`;
        else if (!r.cand.length) h += "<p><b>Posibilidades compatibles</b><br>Ningún patrón del catálogo es compatible con los datos ingresados.</p>";
        else h += "<p><b>Posibilidades compatibles</b></p>" + r.cand.map(c => `<div class="ap-c ${c.estado}"><b>${esc(c.ent.nombre)}</b> — ${c.estado === "compatible" ? "✔ compatible" : "◐ posible (faltan datos)"}<br><small>Coincide: ${c.ok.map(x => esc(x[0] + ": " + x[1])).join("; ") || "—"}${c.falta.length ? "<br>Sin evaluar: " + esc(c.falta.join(", ")) : ""}<br>Ref.: ${esc(c.ent.ref)} · ${valid()[m.id + ":" + c.ent.id] ? "validada" : "borrador"}</small></div>`).join("");
        if (r.clasif) h += `<p><b>📊 Clasificación</b><br>${r.clasif.txt ? esc(r.clasif.txt) + " <small>(" + esc(m.version) + ")</small>" : esc(r.clasif.motivo)}</p>` + (r.clasif.reco ? `<p><b>Recomendación</b><br>${esc(r.clasif.reco)}</p>` : "");
        h += `<p class="andy-nota">${esc(M.LIM)}</p>`;
        b.append(bub(h));
        const o = el("div", "andy-ops");
        if (r.suficiente && r.cand.length) o.append(btn("⚖ Tabla comparativa de diferenciales", "andy-op", () => { S.tabla = !S.tabla; window.AndyRender(); }));
        if (S.tabla && r.cand.length) b.append(tabla(m, s, r));
        o.append(btn("📄 Generar informe", "andy-op", () => ir("inf", {})), btn("✅ Usar en el informe de la app", "andy-op pri", () => aplicarDe(m, s, r)), btn("🔁 Nuevo análisis", "andy-op", () => { pila.pop(); abrirForm(m.id); }));
        b.append(o);
    }
    function tabla(m, s, r) {
        const ents = r.cand.map(c => c.ent), ids = [...new Set(ents.flatMap(e => Object.keys(e.criterios || {})))], cs = ids.map(i => m.campos.find(c => c.id === i));
        let h = `<table class="ap-t"><tr><th>Descriptor</th>${ents.map(e => `<th>${esc(e.nombre.split(" (")[0])}</th>`).join("")}</tr>`;
        cs.forEach(c => { const v = s[c.id], u = !v || v === "No evaluado" || (Array.isArray(v) && !v.length); h += `<tr><td><b>${esc(c.etq)}</b><br><small>${u ? "no evaluado" : esc(Array.isArray(v) ? v.join(", ") : v)}</small></td>` + ents.map(e => { const x = (e.criterios || {})[c.id]; if (!x) return "<td>—</td>"; const ok = !u && (Array.isArray(v) ? x.every(y => v.includes(y)) : x.includes(v)); return `<td class="${u ? "" : ok ? "si" : "no"}">${u ? "·" : ok ? "✓" : "✗"} ${esc(x.join(" / "))}</td>`; }).join("") + "</tr>"; });
        const w = el("div", "ap-tw", h + "</table><small>✓ coincide · ✗ contradice · · sin evaluar</small>"); return w;
    }
    function inf(b) {
        if (!S.ult) return b.append(bub("Aún no hay un análisis. Primero usa <b>Analizar lesión</b> 🔬 y luego vuelvo aquí con el informe estructurado."));
        const m = MODS[S.ult.id], s = S.ult.s, r = ev(m, s), est = typeof sonoDB !== "undefined" && sonoDB[m.estudio];
        const txt = M.informe(m, s, r, { titulo: "Sonografía " + m.nombre.toLowerCase() + (s.lado ? " · " + s.lado.toLowerCase() : ""), tecnica: est && est.normalSections.tecnica, unidad: U() });
        b.append(bub("<b>📄 Informe estructurado</b><br><small>Solo usa los datos que ingresaste y las reglas del catálogo.</small>"));
        const t = el("textarea", "ap-ta"); t.value = txt; t.readOnly = true; t.rows = 14; b.append(t);
        b.append(el("div", "andy-ops")); const o = b.lastChild;
        o.append(btn("📋 Copiar", "andy-op pri", () => { (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).catch(() => { t.select(); document.execCommand("copy"); }).finally(() => showToast("Informe copiado")); }), btn("✅ Usar en el informe de la app", "andy-op", () => aplicarDe(m, s, r)));
    }
    function tablaClasif(m) { return `<b>${m.icono} ${esc(m.nombre)} · ${esc(m.clasif.nombre)}</b><br><small>${esc(m.version)}</small><table class="ap-t">${m.clasif.tabla.map(x => `<tr><td><b>${esc(x[0])}</b></td><td>${esc(x[1])}</td></tr>`).join("")}</table>`; }
    function clasif(b, d) {
        const ms = d.id ? [MODS[d.id]] : Object.values(MODS).filter(m => m.clasif);
        b.append(bub("<b>📊 Clasificaciones médicas</b>")); ms.forEach(m => b.append(bub(tablaClasif(m))));
        b.append(el("div", "andy-ops")); b.lastChild.append(btn("Ver FIGO, Bosniak y O-RADS", "andy-op", () => ESM_UI.REG.clasif()), btn("📒 Apuntes de consulta del Dr. Esmayanson de León", "andy-op", () => ir("apuntes", {})));
    }
    function apuntes(b) {
        if (!APUNTES) return b.append(bub("Aún no hay apuntes cargados."));
        b.append(bub(`<b>📒 ${esc(APUNTES.titulo)}</b><br><small>${esc(APUNTES.nota)}</small>`));
        APUNTES.bloques.forEach(x => b.append(bub(`<b>${esc(x.titulo)}</b><table class="ap-t">${x.filas.map(f => f.length === 1 && f[0].startsWith("## ") ? `<tr><td colspan="9"><b>${esc(f[0].slice(3))}</b></td></tr>` : `<tr>${f.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`)));
    }
    function bib(b, d) {
        if (!d.id) { b.append(bub("<b>📚 Biblioteca de patologías</b><br>Elige el módulo.")); const o = el("div", "andy-ops"); Object.values(MODS).forEach(m => o.append(btn(`${m.icono} ${esc(m.nombre)}`, "andy-op", () => ir("bib", { id: m.id })))); return b.append(o); }
        const m = MODS[d.id]; b.append(bub(`<b>${m.icono} ${esc(m.nombre)}</b><br><small>${esc(m.version)}. Las reglas son borradores hasta que las marques como validadas.</small>`));
        m.entidades.forEach(e => {
            const k = m.id + ":" + e.id, v = valid()[k], cr = Object.entries(e.criterios || {}).map(([c, x]) => `${esc(m.campos.find(y => y.id === c).etq)}: ${esc(x.join(" / "))}`).join("<br>") || (e.alguno ? "Basta alguno de: " + e.alguno.map(r => esc(m.campos.find(y => y.id === r.c).etq + " (" + r.v.join(" / ") + ")")).join("; ") : "");
            const c = bub(`<b>${esc(e.nombre)}</b> <small>(${esc(e.grupo)})</small><br><small>${cr}</small>${e.cat ? `<br><small><b>Categoría:</b> ${esc(e.cat)}</small>` : ""}${e.rec ? `<br><small>${esc(e.rec)}</small>` : ""}<br><small>Ref.: ${esc(e.ref)}<br>Estado: <b>${v ? "validada por " + esc(v.u) + " (" + new Date(v.t).toLocaleDateString("es-DO") + ")" : "borrador"}</b></small>`);
            c.append(btn(v ? "Quitar validación" : "Marcar como validada", "andy-op", () => { const a = valid(); v ? delete a[k] : a[k] = { u: user(), t: new Date().toISOString() }; localStorage.setItem("esm_andy_val", JSON.stringify(a)); if (ESM.audit) ESM.audit((v ? "Quitó validación de " : "Validó ") + k); window.AndyRender(); })); b.append(c);
        });
    }
    function hist(b) {
        const h = J("esm_andy_hist", []); b.append(bub("<b>🕘 Historial de análisis</b>" + (h.length ? "" : "<br>Todavía no hay análisis guardados.")));
        const o = el("div", "andy-ops"); h.slice(0, 40).forEach(x => o.append(btn(`${new Date(x.t).toLocaleString("es-DO", { dateStyle: "short", timeStyle: "short" })} · ${esc(x.u)}<br><small>${esc(x.mod)}: ${esc(x.titulo)}</small>`, "andy-op", () => ir("res", { id: x.mod, s: x.sel }))));
        if (h.length) o.append(btn("🗑 Borrar historial", "andy-op ns", () => { if (confirm("¿Borrar todo el historial de análisis?")) { localStorage.removeItem("esm_andy_hist"); window.AndyRender(); } }));
        b.append(o);
    }
    const V = { apuntes, organos, organo, form, res: resv, inf, clasif, bib, hist };
    window.AndyPanel = { cards, activo: () => pila.length > 0, volver: () => { pila.pop(); }, reset: () => { pila = []; }, render: b => { const t = pila[pila.length - 1]; V[t.v](b, t.d); b.scrollTop = 0; } };
})();
