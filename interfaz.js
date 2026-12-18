/* MEJORAS DE INTERFAZ: buscador, categorías plegables, favoritos, hallazgos activos, selector de estudio,
   vista móvil en dos pestañas, copiar conclusión, modo oscuro y último estudio recordado. */
(function () {
    const $ = id => document.getElementById(id);
    const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
    const norm = s => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const leer = (k) => { try { return new Set(JSON.parse(LS(k) || "[]")); } catch (e) { return new Set(); } };
    const colaps = leer("esm_colaps"), favs = leer("esm_favs");
    const guardar = () => { LS("esm_colaps", JSON.stringify([...colaps])); LS("esm_favs", JSON.stringify([...favs])); };
    let busq = "", primera = true;

    // ---- Envolver funciones de la app ----
    const _render = renderFindingsUI, _tabs = renderModuleTabs, _load = loadStudyModule;
    window.renderFindingsUI = function () { _render(); post(); };
    window.renderModuleTabs = function () {
        _tabs();
        const s = $("esm-estudio"); if (!s) return;
        s.innerHTML = "";
        Object.values(sonoDB).forEach(m => {
            const o = document.createElement("option");
            o.value = m.id; o.textContent = m.title; o.selected = m.id === currentStudyId;
            s.appendChild(o);
        });
    };
    window.loadStudyModule = function (id) {
        if (primera) { primera = false; const u = LS("esm_ultimo"); if (u && sonoDB[u]) id = u; }
        busq = ""; const b = $("esm-buscar"); if (b) b.value = "";
        LS("esm_ultimo", id);
        _load(id);
    };

    // ---- Post-proceso del panel de hallazgos ----
    function post() {
        const panel = $("findings-panel"), mod = sonoDB[currentStudyId];
        if (!panel || !mod) return;
        const q = norm(busq);
        [...panel.children].forEach(card => {
            const h = card.querySelector("h3"), grid = card.children[1];
            if (!h || !grid) return;
            h.querySelectorAll(".esm-extra").forEach(e => e.remove());
            const cat = currentStudyId + "|" + h.firstChild.textContent + h.textContent.trim();
            let vis = 0, act = 0;
            const items = [...grid.children];
            items.forEach(it => {
                it.querySelectorAll(".esm-star").forEach(e => e.remove());
                const labEl = it.querySelector("label") || it.querySelector("span");
                const key = currentStudyId + "|" + (labEl ? labEl.textContent.trim() : "");
                const ok = !q || norm(it.textContent).includes(q);
                it.style.display = ok ? "" : "none"; it.style.position = "relative";
                if (ok) vis++;
                if (/border-clinical-(500|400)/.test(it.className)) act++;
                const st = document.createElement("span");
                st.className = "esm-star" + (favs.has(key) ? " on" : "");
                st.textContent = favs.has(key) ? "★" : "☆";
                st.onclick = e => { e.preventDefault(); e.stopPropagation(); favs.has(key) ? favs.delete(key) : favs.add(key); guardar(); post(); };
                it.appendChild(st); it._fav = favs.has(key);
            });
            items.filter(i => i._fav).reverse().forEach(i => grid.prepend(i));
            const cerrada = colaps.has(cat) && !q;
            grid.style.display = cerrada ? "none" : "";
            card.style.display = (q && vis === 0) ? "none" : "";
            const ex = document.createElement("span");
            ex.className = "esm-extra";
            ex.innerHTML = (act ? `<b class="esm-cuenta">${act}</b>` : "") + `<i class="esm-flecha">${cerrada ? "▸" : "▾"}</i>`;
            h.appendChild(ex); h.style.cursor = "pointer";
            h.onclick = () => { colaps.has(cat) ? colaps.delete(cat) : colaps.add(cat); guardar(); post(); };
        });
        activos();
    }

    function activos() {
        const box = $("esm-activos"), mod = sonoDB[currentStudyId];
        if (!box || !mod) return;
        box.innerHTML = "";
        mod.findings.forEach(f => {
            const v = activeSelections[f.id];
            let txt = null;
            if (f.type === "checkbox" && v === true) txt = f.label;
            else if (f.type === "select" && v && v !== f.options[0]) txt = f.label + ": " + v;
            if (!txt) return;
            const c = document.createElement("span");
            c.className = "esm-chip"; c.textContent = txt + " ";
            const x = document.createElement("button");
            x.type = "button"; x.textContent = "×";
            x.onclick = () => { delete activeSelections[f.id]; renderFindingsUI(); compileReportText(); };
            c.appendChild(x); box.appendChild(c);
        });
        box.style.display = box.children.length ? "flex" : "none";
    }

    // ---- Construcción de controles ----
    function construir() {
        const panel = $("findings-panel");
        const barra = document.createElement("div");
        barra.id = "esm-barra";
        barra.innerHTML = `<input id="esm-buscar" type="search" placeholder="Buscar patología…" autocomplete="off"><div id="esm-activos"></div>`;
        panel.before(barra);
        $("esm-buscar").oninput = e => { busq = e.target.value; post(); };

        const tabs = $("study-modules-tabs");
        const sel = document.createElement("select");
        sel.id = "esm-estudio"; sel.onchange = e => loadStudyModule(e.target.value);
        tabs.before(sel); tabs.style.display = "none";

        const copBtn = $("btn-copy-main");
        const bc = document.createElement("button");
        bc.type = "button"; bc.id = "esm-copiar-concl"; bc.className = "esm-btn";
        bc.innerHTML = "<span>Solo conclusión</span>";
        bc.onclick = () => {
            const v = $("report-output").value, i = v.search(/IMPRESI[OÓ]N DIAGN[OÓ]STICA:?/);
            const t = i >= 0 ? v.slice(i) : v;
            (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).catch(() => {
                const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); document.execCommand("copy"); a.remove();
            }).finally(() => showToast("Conclusión copiada"));
        };
        copBtn.before(bc);

        const oscuro = document.createElement("button");
        oscuro.type = "button"; oscuro.className = "esm-btn"; oscuro.title = "Modo oscuro"; oscuro.textContent = "🌙";
        const aplicar = on => { document.documentElement.classList.toggle("oscuro", on); LS("esm_oscuro", on ? "1" : "0"); };
        oscuro.onclick = () => aplicar(!document.documentElement.classList.contains("oscuro"));
        document.querySelector("header > div:last-child").appendChild(oscuro);
        if (LS("esm_oscuro") === "1") aplicar(true);

        const main = document.querySelector("main"); main.dataset.vista = "hallazgos";
        const bar = document.createElement("div");
        bar.id = "esm-movil";
        bar.innerHTML = `<button data-v="hallazgos" class="on">Hallazgos</button><button data-v="informe">Informe</button><button id="esm-copiar-fijo">Copiar</button>`;
        main.after(bar);
        bar.querySelectorAll("[data-v]").forEach(b => b.onclick = () => {
            main.dataset.vista = b.dataset.v;
            bar.querySelectorAll("[data-v]").forEach(x => x.classList.toggle("on", x === b));
        });
        $("esm-copiar-fijo").onclick = () => copyReportToClipboard();
    }
    document.addEventListener("DOMContentLoaded", construir);
})();
