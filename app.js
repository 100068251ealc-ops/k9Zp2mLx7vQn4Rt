window.ESTUDIOS = window.ESTUDIOS || {};
function registrarEstudio(m) { window.ESTUDIOS[m.id] = m; }
function cargarDatos(cb) {
    if (window.ESM_UNICO) return setTimeout(cb, 0);
    const lista = (window.CONFIG && CONFIG.archivosDatos) || [];
    let i = 0;
    (function sig() {
        if (i >= lista.length) return cb();
        const s = document.createElement("script");
        s.src = "datos_" + lista[i++] + ".js";
        s.onload = sig;
        s.onerror = () => { console.warn("No se pudo cargar", s.src); sig(); };
        document.head.appendChild(s);
    })();
}

        /**
         * BANCO DE DATOS MODULAR POR ESTUDIO
         * Diseñado bajo terminología radiológica actualizada y texto plano limpio (sin markdown/negritas)
         * para facilitar su inserción directa en sistemas clínicos RIS/PACS.
         */
        const FACTORY_SONO_MODULES = window.ESTUDIOS;

        // ESTADO DE LA APLICACIÓN
        const STORAGE_KEY = (window.CONFIG && CONFIG.claveAlmacen) || "sonoreport_pro_db_v2";
        let sonoDB = {};
        let currentStudyId = "abdominal";
        let activeSelections = {};
        let currentMeasurements = {};
        let patientRecord = { name: "", id: "", age: "" };
        let modalEditingStudyId = "abdominal";

        // INICIALIZACIÓN
        function iniciarApp() {
            initDatabase();
            mergeFactoryModules();
            ["patient-ribbon","modal-patient"].forEach(i => { const e = document.getElementById(i); if (e) e.remove(); });
            renderModuleTabs();
            loadStudyModule("abdominal");

            document.getElementById("report-output").addEventListener("input", updateStatsCounter);
        }

        function initDatabase() {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                try {
                    sonoDB = JSON.parse(saved);
                } catch (e) {
                    sonoDB = JSON.parse(JSON.stringify(FACTORY_SONO_MODULES));
                }
            } else {
                sonoDB = JSON.parse(JSON.stringify(FACTORY_SONO_MODULES));
                persistDatabase();
            }
        }

        function mergeFactoryModules() {
            Object.keys(FACTORY_SONO_MODULES).forEach(k => {
                const f = FACTORY_SONO_MODULES[k];
                const s = sonoDB[k];
                if (!s) { sonoDB[k] = JSON.parse(JSON.stringify(f)); return; }
                if (f.lesiones) s.lesiones = JSON.parse(JSON.stringify(f.lesiones));
                ["cierre", "lineaNormal"].forEach(p => { if (f[p] !== undefined && s[p] === undefined) s[p] = f[p]; });
                f.findings.forEach(x => { if (!s.findings.some(y => y.id === x.id)) s.findings.push(JSON.parse(JSON.stringify(x))); });
                /* CORRECCIONES: si el archivo de datos trae "revision" mayor y lista "corregidos", esos hallazgos se actualizan aunque ya existan guardados en el navegador. */
                if (f.corregidos && (s.revCorr || 0) < (f.revision || 0)) {
                    f.corregidos.forEach(id => { const nf = f.findings.find(x => x.id === id); if (!nf) return; const i = s.findings.findIndex(y => y.id === id); if (i >= 0) s.findings[i] = JSON.parse(JSON.stringify(nf)); });
                    s.revCorr = f.revision;
                }
                f.measurements.forEach(x => { if (!s.measurements.some(y => y.id === x.id)) s.measurements.push(Object.assign({}, x)); });
                Object.keys(f.normalSections).forEach(key => { if (!(key in s.normalSections)) s.normalSections[key] = f.normalSections[key]; });
                if (k === "pelvica" && !/SUPRAP/i.test(s.title)) { s.title = f.title; s.normalSections.header = f.normalSections.header; }
            });
            persistDatabase();
        }

        function persistDatabase() {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(sonoDB));
        }

        // NAVEGACIÓN ENTRE MÓDULOS DE ESTUDIO
        function renderModuleTabs() {
            const container = document.getElementById("study-modules-tabs");
            container.innerHTML = "";

            Object.values(sonoDB).forEach(mod => {
                const isActive = mod.id === currentStudyId;
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = `px-3 py-1.5 text-xs font-semibold rounded-lg transition flex items-center gap-1.5 ${
                    isActive
                        ? "bg-white text-clinical-700 shadow-xs border border-slate-200/80"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                }`;
                btn.innerHTML = `<i class="${mod.icon || 'fa-solid fa-stethoscope'} ${isActive ? 'text-clinical-600' : 'text-slate-400'}"></i><span>${mod.title}</span>`;
                btn.onclick = () => loadStudyModule(mod.id);
                container.appendChild(btn);
            });
        }

        function loadStudyModule(studyId) {
            currentStudyId = studyId;
            activeSelections = {};
            currentMeasurements = {};

            const mod = sonoDB[studyId];
            if (mod && mod.measurements) {
                mod.measurements.forEach(m => {
                    currentMeasurements[m.id] = "";
                });
            }

            renderModuleTabs();
            renderFindingsUI();
            renderMeasurementsUI();
            compileReportText();
        }

        // RENDERIZADO DE CONTROLES INTERACTIVOS
        function renderFindingsUI() {
            const panel = document.getElementById("findings-panel");
            panel.innerHTML = "";

            const mod = sonoDB[currentStudyId];
            if (!mod) return;

            // Agrupar por categoría
            const grouped = {};
            mod.findings.forEach(item => {
                const cat = item.category || "Hallazgos";
                if (!grouped[cat]) grouped[cat] = [];
                grouped[cat].push(item);
            });

            Object.entries(grouped).forEach(([categoryName, items]) => {
                const card = document.createElement("div");
                card.className = "bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs";

                const title = document.createElement("h3");
                title.className = "text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 pb-1.5 border-b border-slate-100 flex items-center gap-2";
                title.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-clinical-500"></span>${categoryName}`;
                card.appendChild(title);

                const grid = document.createElement("div");
                grid.className = "grid grid-cols-1 sm:grid-cols-2 gap-2.5";

                items.forEach(finding => {
                    if (finding.type === "checkbox") {
                        const isSelected = !!activeSelections[finding.id];
                        const btn = document.createElement("button");
                        btn.type = "button";
                        btn.className = `p-2.5 rounded-lg text-xs font-medium text-left transition flex items-center justify-between border ${
                            isSelected
                                ? "bg-clinical-50 text-clinical-900 border-clinical-500 ring-1 ring-clinical-500/20 shadow-2xs"
                                : "bg-slate-50/70 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300"
                        }`;
                        btn.onclick = () => {
                            activeSelections[finding.id] = !activeSelections[finding.id];
                            renderFindingsUI();
                            compileReportText();
                        };
                        btn.innerHTML = `
                            <span class="pr-2 leading-snug">${finding.label}</span>
                            <span class="w-4 h-4 shrink-0 rounded flex items-center justify-center text-[10px] transition ${
                                isSelected ? "bg-clinical-600 text-white" : "bg-white border border-slate-300"
                            }">
                                ${isSelected ? '<i class="fa-solid fa-check"></i>' : ''}
                            </span>
                        `;
                        grid.appendChild(btn);
                    } else if (finding.type === "select") {
                        const currentVal = activeSelections[finding.id] || finding.options[0];
                        const isModified = currentVal !== finding.options[0];

                        const box = document.createElement("div");
                        box.className = `p-2 rounded-lg border transition flex flex-col gap-1 ${
                            isModified ? "bg-clinical-50/70 border-clinical-400" : "bg-slate-50/70 border-slate-200"
                        }`;

                        const lbl = document.createElement("label");
                        lbl.className = "text-[11px] font-semibold text-slate-600";
                        lbl.textContent = finding.label;
                        box.appendChild(lbl);

                        const sel = document.createElement("select");
                        sel.className = "w-full bg-white text-slate-800 text-xs font-medium border border-slate-300 rounded-md px-2 py-1.5 focus:outline-none focus:border-clinical-500";
                        finding.options.forEach(opt => {
                            const optionEl = document.createElement("option");
                            optionEl.value = opt;
                            optionEl.textContent = opt;
                            if (opt === currentVal) optionEl.selected = true;
                            sel.appendChild(optionEl);
                        });

                        sel.onchange = (e) => {
                            activeSelections[finding.id] = e.target.value;
                            renderFindingsUI();
                            compileReportText();
                        };

                        box.appendChild(sel);
                        grid.appendChild(box);
                    }
                });

                card.appendChild(grid);
                panel.appendChild(card);
            });
        }

        // RENDERIZADO DE CAMPOS NUMÉRICOS DINÁMICOS
        function renderMeasurementsUI() {
            const container = document.getElementById("measurements-panel");
            container.innerHTML = "";

            const mod = sonoDB[currentStudyId];
            if (!mod || !mod.measurements) return;

            mod.measurements.forEach(m => {
                const wrap = document.createElement("div");
                wrap.className = "bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 flex flex-col";

                const lbl = document.createElement("label");
                lbl.className = "text-[10px] font-medium text-slate-500 truncate mb-0.5";
                lbl.textContent = m.label;

                const inp = document.createElement("input");
                inp.type = "text";
                inp.value = currentMeasurements[m.id] !== undefined ? currentMeasurements[m.id] : m.default;
                inp.className = "bg-white text-slate-900 font-semibold text-xs border border-slate-300 rounded px-1.5 py-0.5 w-full focus:outline-none focus:border-clinical-500";
                inp.oninput = (e) => {
                    currentMeasurements[m.id] = e.target.value;
                    compileReportText();
                };

                wrap.appendChild(lbl);
                wrap.appendChild(inp);
                container.appendChild(wrap);
            });
        }

        // MOTOR DE COMPILACIÓN DEL INFORME EN TEXTO PLANO LIMPIO
        function compileReportText() {
            const mod = sonoDB[currentStudyId];
            if (!mod) return;

            const sections = JSON.parse(JSON.stringify(mod.normalSections));
            const conclusions = [];
            const pend = {};
            const concIds = [];

            mod.findings.forEach(finding => {
                const state = activeSelections[finding.id];
                if (finding.sectionSets && state && finding.sectionSets[state]) Object.assign(sections, finding.sectionSets[state]);

                if (finding.type === "checkbox" && state === true) {
                    if (finding.replacesKey && finding.textActive) {
                        sections[finding.replacesKey] = finding.textActive; (pend[finding.replacesKey] = pend[finding.replacesKey] || []).push(finding.textActive);
                    }
                    if (finding.conclusionText) {
                        conclusions.push(finding.conclusionText); concIds.push(finding.id);
                    }
                } else if (finding.type === "select" && state && state !== finding.options[0]) {
                    if (finding.replacesKey && finding.texts && finding.texts[state]) {
                        sections[finding.replacesKey] = finding.texts[state]; (pend[finding.replacesKey] = pend[finding.replacesKey] || []).push(finding.texts[state]);
                    }
                    if (finding.conclusionMap && finding.conclusionMap[state]) {
                        conclusions.push(finding.conclusionMap[state]); concIds.push(finding.id);
                    } else if (finding.conclusionText) {
                        conclusions.push(`${finding.conclusionText} (${state.toUpperCase()})`); concIds.push(finding.id);
                    }
                }
            });

            Object.keys(pend).forEach(k => { if (pend[k].length > 1 && window.componerSeccion) sections[k] = componerSeccion(pend[k]); });
            if (window.aplicarLesiones) aplicarLesiones(mod, sections, conclusions, concIds);
            const lines = [];

            // Encabezado del estudio
            if (sections.header) {
                lines.push(sections.header);
            }

            
            // Cuerpo descriptivo por órganos
            Object.entries(sections).forEach(([key, text]) => {
                if (key !== "header" && key !== "conclusionDefault") {
                    if (text) lines.push(text);
                }
            });

            // Impresión diagnóstica final
            if (window.fusionarBilateral) fusionarBilateral(sonoDB[currentStudyId], conclusions, concIds);
            if (conclusions.length > 0) {
                const diagBlock = ["IMPRESIÓN DIAGNÓSTICA:"];
                conclusions.forEach((c, i) => {
                    diagBlock.push(conclusions.length > 1 ? `${i + 1}. ${c}` : c);
                });
                const mod_ = sonoDB[currentStudyId] || {};
                if (conclusions.length <= 1 && mod_.lineaNormal) diagBlock.push(mod_.lineaNormal);
                if (mod_.cierre) diagBlock.push(mod_.cierre);
                lines.push(diagBlock.join("\n"));
            } else {
                lines.push(sections.conclusionDefault || "IMPRESIÓN DIAGNÓSTICA:\nESTUDIO DENTRO DE LÍMITES NORMALES.");
            }

            let finalOutput = lines.join("\n\n");

            // Sustitución de variables de medidas {var}
            finalOutput = finalOutput.replace(/((?:\{\w+\}\s*[xX×]\s*)*\{\w+\})\s*(mm|cm)\b/gi, (m, v, u) => v + " \u0003" + (u === u.toUpperCase() ? "U" : "l"));
            Object.entries(currentMeasurements).forEach(([varKey, val]) => {
                const regex = new RegExp(`\\{${varKey}\\}`, "g");
                finalOutput = finalOutput.replace(regex, val || "\u0001");
            });

            { const _u = window.esmUnidad ? esmUnidad() : "mm"; finalOutput = finalOutput.replace(/ \u0003([Ul])/g, (m, c) => " " + (c === "U" ? _u.toUpperCase() : _u)); }
            finalOutput = (window.limpiarVacios ? limpiarVacios(finalOutput) : finalOutput.replace(/\u0001/g, "__"));
            const outputEl = document.getElementById("report-output");
            outputEl.value = finalOutput;
            updateStatsCounter();
        }

        function resetCurrentStudyToNormal() {
            activeSelections = {};
            renderFindingsUI();
            compileReportText();
            showToast("Plantilla restablecida a valores normales");
        }

        function updateStatsCounter() {
            const val = document.getElementById("report-output").value;
            const trimmed = val.trim();
            const words = trimmed ? trimmed.split(/\s+/).length : 0;
            document.getElementById("stats-counter").textContent = `${words} palabras • ${val.length} caracteres`;
        }

        // COPIAR AL PORTAPAPELES
        function copyReportToClipboard() {
            const textarea = document.getElementById("report-output");
            textarea.select();
            textarea.setSelectionRange(0, 99999);
            document.execCommand("copy");
            window.getSelection().removeAllRanges();
            showToast("Informe copiado al portapapeles");
        }

        // DESCARGAR INFORME EN TXT
        function downloadReportTXT() {
            const text = document.getElementById("report-output").value;
            const dateStr = new Date().toISOString().slice(0, 10);
            const patientSlug = patientRecord.name ? `_${patientRecord.name.trim().replace(/\s+/g, "_")}` : "";
            const filename = `Informe_${currentStudyId}${patientSlug}_${dateStr}.txt`;

            const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = filename;
            a.click();
            URL.revokeObjectURL(url);
        }

        // DESCARGAR EL PROPIO ARCHIVO HTML AUTOCONTENIDO
        function downloadSelfHTML() {
            const htmlContent = "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
            const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "SonoReport_Pro_Radiologia.html";
            a.click();
            URL.revokeObjectURL(url);
            showToast("Archivo HTML descargado para uso local");
        }

        // TOAST DE CONFIRMACIÓN
        function showToast(msg, isError = false) {
            const toast = document.getElementById("toast-notification");
            const icon = document.getElementById("toast-icon");
            const text = document.getElementById("toast-message");

            text.textContent = msg;
            icon.className = isError
                ? "fa-solid fa-circle-exclamation text-red-400 text-base"
                : "fa-solid fa-circle-check text-emerald-400 text-base";

            toast.classList.remove("hidden");
            clearTimeout(window._toastTimer);
            window._toastTimer = setTimeout(() => {
                toast.classList.add("hidden");
            }, 2600);
        }

        // =====================================================================
        // GESTOR DE BANCO DE DATOS (EDICIÓN Y CREACIÓN DE HALLAZGOS)
        // =====================================================================
        function openDatabaseManager() {
            modalEditingStudyId = currentStudyId;
            renderDatabaseModal();
            document.getElementById("modal-database").classList.remove("hidden");
        }

        function closeDatabaseManager() {
            document.getElementById("modal-database").classList.add("hidden");
        }

        function renderDatabaseModal() {
            const tabsContainer = document.getElementById("db-modal-tabs");
            tabsContainer.innerHTML = "";

            Object.values(sonoDB).forEach(mod => {
                const isActive = mod.id === modalEditingStudyId;
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = `px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                    isActive
                        ? "bg-amber-500 text-white shadow-2xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`;
                btn.textContent = mod.title;
                btn.onclick = () => {
                    modalEditingStudyId = mod.id;
                    renderDatabaseModal();
                };
                tabsContainer.appendChild(btn);
            });

            const body = document.getElementById("db-modal-body");
            body.innerHTML = "";

            const mod = sonoDB[modalEditingStudyId];
            if (!mod) return;

            // Sección 1: Textos Base Normales
            const normalCard = document.createElement("div");
            normalCard.className = "bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-2xs";
            normalCard.innerHTML = `<h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">1. Plantilla Base Normal (${mod.title})</h4>`;

            Object.entries(mod.normalSections).forEach(([secKey, secText]) => {
                const row = document.createElement("div");
                row.className = "space-y-1";
                row.innerHTML = `
                    <label class="block text-[11px] font-semibold text-slate-600 uppercase">${secKey}</label>
                    <textarea data-edit-normal="${secKey}" rows="2" class="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-mono text-xs text-slate-800 focus:border-clinical-500 focus:outline-none">${secText}</textarea>
                `;
                normalCard.appendChild(row);
            });
            body.appendChild(normalCard);

            // Sección 2: Patologías Configuradas
            const findingsCard = document.createElement("div");
            findingsCard.className = "bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-2xs";
            findingsCard.innerHTML = `<h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">2. Hallazgos Patológicos Configurados</h4>`;

            mod.findings.forEach((f, idx) => {
                const itemDiv = document.createElement("div");
                itemDiv.className = "bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2";

                if (f.type === "checkbox") {
                    itemDiv.innerHTML = `
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-bold text-clinical-800">${f.label} <span class="text-[10px] font-normal text-slate-500">(${f.category})</span></span>
                            <button type="button" onclick="deleteFinding('${modalEditingStudyId}', ${idx})" class="text-red-500 hover:text-red-700 text-xs font-medium flex items-center gap-1">
                                <i class="fa-solid fa-trash-can"></i> Eliminar
                            </button>
                        </div>
                        <div>
                            <label class="block text-[10px] font-semibold text-slate-500 mb-0.5">Texto descriptivo en informe:</label>
                            <textarea data-edit-finding-idx="${idx}" rows="2" class="w-full bg-white border border-slate-300 rounded p-2 font-mono text-xs text-slate-800 focus:border-clinical-500 focus:outline-none">${f.textActive || ""}</textarea>
                        </div>
                        <div>
                            <label class="block text-[10px] font-semibold text-slate-500 mb-0.5">Impresión diagnóstica:</label>
                            <input type="text" data-edit-finding-conc="${idx}" value="${f.conclusionText || ""}" class="w-full bg-white border border-slate-300 rounded px-2 py-1 font-mono text-xs text-slate-800 focus:border-clinical-500 focus:outline-none">
                        </div>
                    `;
                } else if (f.type === "select") {
                    let optionsHtml = "";
                    Object.entries(f.texts || {}).forEach(([optKey, optText]) => {
                        optionsHtml += `
                            <div class="mt-1.5 pl-2 border-l-2 border-clinical-300">
                                <label class="block text-[10px] font-semibold text-slate-600">${optKey}:</label>
                                <textarea data-edit-select-idx="${idx}" data-edit-select-opt="${optKey}" rows="2" class="w-full bg-white border border-slate-300 rounded p-1.5 font-mono text-xs text-slate-800 focus:border-clinical-500 focus:outline-none">${optText}</textarea>
                            </div>
                        `;
                    });

                    itemDiv.innerHTML = `
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-bold text-clinical-800">${f.label} <span class="text-[10px] font-normal text-slate-500">(Selector múltiple - ${f.category})</span></span>
                            <button type="button" onclick="deleteFinding('${modalEditingStudyId}', ${idx})" class="text-red-500 hover:text-red-700 text-xs font-medium flex items-center gap-1">
                                <i class="fa-solid fa-trash-can"></i> Eliminar
                            </button>
                        </div>
                        ${optionsHtml}
                    `;
                }

                findingsCard.appendChild(itemDiv);
            });

            body.appendChild(findingsCard);
        }

        function saveDatabaseEdits() {
            const mod = sonoDB[modalEditingStudyId];

            // Guardar textos normales
            document.querySelectorAll("[data-edit-normal]").forEach(el => {
                const key = el.getAttribute("data-edit-normal");
                mod.normalSections[key] = el.value;
            });

            // Guardar hallazgos tipo checkbox
            document.querySelectorAll("[data-edit-finding-idx]").forEach(el => {
                const idx = parseInt(el.getAttribute("data-edit-finding-idx"), 10);
                if (mod.findings[idx]) {
                    mod.findings[idx].textActive = el.value;
                }
            });

            document.querySelectorAll("[data-edit-finding-conc]").forEach(el => {
                const idx = parseInt(el.getAttribute("data-edit-finding-conc"), 10);
                if (mod.findings[idx]) {
                    mod.findings[idx].conclusionText = el.value;
                }
            });

            // Guardar hallazgos tipo select
            document.querySelectorAll("[data-edit-select-idx]").forEach(el => {
                const idx = parseInt(el.getAttribute("data-edit-select-idx"), 10);
                const optKey = el.getAttribute("data-edit-select-opt");
                if (mod.findings[idx] && mod.findings[idx].texts) {
                    mod.findings[idx].texts[optKey] = el.value;
                }
            });

            persistDatabase();
            closeDatabaseManager();
            renderFindingsUI();
            compileReportText();
            showToast("Cambios guardados en el banco de datos");
        }

        function deleteFinding(studyId, index) {
            sonoDB[studyId].findings.splice(index, 1);
            persistDatabase();
            renderDatabaseModal();
            if (studyId === currentStudyId) {
                renderFindingsUI();
                compileReportText();
            }
            showToast("Hallazgo eliminado");
        }

        function resetFactoryDatabase() {
            sonoDB = JSON.parse(JSON.stringify(FACTORY_SONO_MODULES));
            persistDatabase();
            renderDatabaseModal();
            loadStudyModule(currentStudyId);
            showToast("Banco de datos restaurado a configuración original");
        }

        // MODAL NUEVO HALLAZGO
        function openNewFindingModal() {
            document.getElementById("nf-study").value = modalEditingStudyId;
            populateTargetOrganSelect();
            document.getElementById("modal-new-finding").classList.remove("hidden");
        }

        function closeNewFindingModal() {
            document.getElementById("modal-new-finding").classList.add("hidden");
        }

        function populateTargetOrganSelect() {
            const studyId = document.getElementById("nf-study").value;
            const select = document.getElementById("nf-target-key");
            select.innerHTML = "";

            const mod = sonoDB[studyId];
            if (!mod) return;

            Object.keys(mod.normalSections).forEach(key => {
                if (key !== "header" && key !== "conclusionDefault") {
                    const opt = document.createElement("option");
                    opt.value = key;
                    opt.textContent = key.toUpperCase();
                    select.appendChild(opt);
                }
            });
        }

        function createNewFinding(e) {
            e.preventDefault();
            const studyId = document.getElementById("nf-study").value;
            const targetKey = document.getElementById("nf-target-key").value;
            const category = document.getElementById("nf-category").value.trim();
            const label = document.getElementById("nf-label").value.trim();
            const varName = document.getElementById("nf-var-name").value.trim().replace(/[^a-zA-Z0-9_]/g, "");
            const varLabel = document.getElementById("nf-var-label").value.trim();
            const varDefault = document.getElementById("nf-var-default").value.trim() || "10";
            const bodyText = document.getElementById("nf-body-text").value.trim();
            const conclusionText = document.getElementById("nf-conclusion-text").value.trim();

            const mod = sonoDB[studyId];
            if (!mod) return;

            // Si definió una variable nueva, agregarla a measurements del módulo
            if (varName) {
                const exists = mod.measurements.some(m => m.id === varName);
                if (!exists) {
                    mod.measurements.push({
                        id: varName,
                        label: varLabel || `${varName} (mm)`,
                        default: varDefault
                    });
                }
                if (studyId === currentStudyId) {
                    currentMeasurements[varName] = varDefault;
                }
            }

            mod.findings.push({
                id: "custom_" + Date.now(),
                category: category,
                label: label,
                type: "checkbox",
                replacesKey: targetKey,
                textActive: bodyText,
                conclusionText: conclusionText
            });

            persistDatabase();
            document.getElementById("form-new-finding").reset();
            closeNewFindingModal();
            renderDatabaseModal();

            if (studyId === currentStudyId) {
                renderFindingsUI();
                renderMeasurementsUI();
                compileReportText();
            }

            showToast("Nuevo diagnóstico agregado al banco de datos");
        }

        // =====================================================================
        // EXPORTACIÓN / IMPORTACIÓN DE RESPALDO JSON
        // =====================================================================
        function exportDatabaseJSON() {
            const jsonStr = JSON.stringify(sonoDB, null, 2);
            const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `Respaldo_SonoReport_${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
            showToast("Copia de seguridad JSON exportada");
        }

        function importDatabaseJSON(event) {
            const file = event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const parsed = JSON.parse(e.target.result);
                    if (parsed && typeof parsed === "object" && Object.values(parsed).some(m => m && m.normalSections && m.findings)) {
                        sonoDB = parsed; mergeFactoryModules();
                        persistDatabase();
                        renderModuleTabs();
                        loadStudyModule(Object.keys(sonoDB)[0]);
                        showToast("Banco de datos JSON importado correctamente");
                    } else {
                        showToast("Estructura de archivo JSON no válida", true);
                    }
                } catch (err) {
                    showToast("Error al procesar el archivo JSON", true);
                }
                event.target.value = "";
            };
            reader.readAsText(file);
        }

        // =====================================================================
        // GESTIÓN DE DATOS DEL PACIENTE
        // =====================================================================
        function openPatientModal() {
            document.getElementById("pt-name").value = patientRecord.name;
            document.getElementById("pt-id").value = patientRecord.id;
            document.getElementById("pt-age").value = patientRecord.age;
            document.getElementById("modal-patient").classList.remove("hidden");
        }

        function closePatientModal() {
            document.getElementById("modal-patient").classList.add("hidden");
        }

        function applyPatientData(e) {
            e.preventDefault();
            patientRecord.name = document.getElementById("pt-name").value.trim();
            patientRecord.id = document.getElementById("pt-id").value.trim();
            patientRecord.age = document.getElementById("pt-age").value.trim();

            updatePatientRibbon();
            closePatientModal();
            compileReportText();
        }

        function clearPatientInfo() {
            patientRecord = { name: "", id: "", age: "" };
            updatePatientRibbon();
            compileReportText();
        }

        function updatePatientRibbon() { return;
            const ribbon = document.getElementById("patient-ribbon");
            const badge = document.getElementById("header-patient-badge");

            if (patientRecord.name || patientRecord.id || patientRecord.age) {
                ribbon.classList.remove("hidden");
                document.getElementById("ribbon-name").textContent = patientRecord.name || "N/E";
                document.getElementById("ribbon-id").textContent = patientRecord.id || "N/E";
                document.getElementById("ribbon-age").textContent = patientRecord.age || "N/E";
                badge.textContent = patientRecord.name ? patientRecord.name.split(" ")[0] : "Paciente Activo";
            } else {
                ribbon.classList.add("hidden");
                badge.textContent = "Datos Paciente";
            }
        }
    
document.addEventListener("DOMContentLoaded", () => cargarDatos(iniciarApp));
