/* COPIAR CON FORMATO: TECNICA e IMPRESION DIAGNOSTICA salen en negrita al pegar (si la plataforma acepta texto con formato). */
(function () {
    const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    function aHTML(t) {
        return t.split("\n").map(l => {
            const m = l.match(/^(T[EÉ]CNICA:|IMPRESI[OÓ]N DIAGN[OÓ]STICA:|RECOMENDACIONES:)(.*)$/);
            const x = m ? `<b>${esc(m[1])}</b>${esc(m[2])}` : esc(l);
            return `<div>${x || "<br>"}</div>`;
        }).join("");
    }
    window.copiarRico = async function (t) {
        const html = aHTML(t);
        try {
            await navigator.clipboard.write([new ClipboardItem({
                "text/html": new Blob([html], { type: "text/html" }),
                "text/plain": new Blob([t], { type: "text/plain" })
            })]);
        } catch (e) {
            const d = document.createElement("div");
            d.contentEditable = "true"; d.style.cssText = "position:fixed;left:-9999px;top:0";
            d.innerHTML = html; document.body.appendChild(d);
            const r = document.createRange(); r.selectNodeContents(d);
            const s = getSelection(); s.removeAllRanges(); s.addRange(r);
            document.execCommand("copy"); s.removeAllRanges(); d.remove();
        }
    };
    window.copyReportToClipboard = () => copiarRico((window.ESM_envolver || (x => x))(document.getElementById("report-output").value)).then(() => showToast("Informe copiado (con negrita)"));
    document.addEventListener("DOMContentLoaded", () => {
        const b = document.getElementById("esm-copiar-concl");
        if (b) b.onclick = () => {
            const v = document.getElementById("report-output").value, i = v.search(/IMPRESI[OÓ]N DIAGN[OÓ]STICA:?/);
            copiarRico(i >= 0 ? v.slice(i) : v).then(() => showToast("Conclusión copiada (con negrita)"));
        };
    });
})();
