/* TEMAS: color por estudio (config.js > colores) o tema fijo elegido en Configuración. */
(function () {
    const L = { 50: 97, 100: 94, 200: 87, 300: 77, 400: 65, 500: 54, 600: 46, 700: 38, 800: 31, 900: 25 };
    const T = { azul: [205, 75], verde: [150, 70], violeta: [268, 65], gris: [215, 10], carbon: [220, 22] };
    window.aplicarTema = function (id) {
        let c = {}; try { c = JSON.parse(localStorage.getItem("esm_cfg")) || {}; } catch (e) {}
        const h = ((window.CONFIG && CONFIG.colores) || {})[id];
        let tono = h === undefined ? 200 : h, sat = 75;
        if (c.tema && T[c.tema]) [tono, sat] = T[c.tema];
        const r = document.documentElement.style;
        Object.keys(L).forEach(k => r.setProperty("--color-clinical-" + k, `hsl(${tono} ${sat}% ${L[k]}%)`));
    };
    const _load = loadStudyModule;
    window.loadStudyModule = function (id) { _load(id); aplicarTema(id); };
})();
