/* PLANTILLA para un estudio nuevo. Copia este archivo, cámbiale el nombre (ej. testicular.js)
   y agrega ese nombre (sin .js) a "archivosDatos" en js/config.js. */
registrarEstudio({
  id: "testicular",
  title: "Testicular",
  icon: "fa-solid fa-notes-medical",
  normalSections: {
    header: "SONOGRAFIA TESTICULAR",
    testiculos: "TESTICULOS: Ambos de tamaño y ecoestructura normales.",
    conclusionDefault: "IMPRESION DIAGNOSTICA:\nESTUDIO NORMAL."
  },
  measurements: [ { id: "tdx", label: "Testículo D (mm)", default: "42" } ],
  findings: [
    { id: "varicocele", category: "Hallazgos", label: "Varicocele", type: "checkbox",
      replacesKey: "testiculos", textActive: "TESTICULOS: Plexo pampiniforme dilatado ({tdx} mm).",
      conclusionText: "VARICOCELE." },
    { id: "hidrocele", category: "Hallazgos", label: "Hidrocele", type: "select",
      options: ["Sin hallazgo", "Leve", "Severo"], replacesKey: "testiculos",
      texts: { "Leve": "TESTICULOS: Escasa lámina de líquido.", "Severo": "TESTICULOS: Abundante líquido." },
      conclusionMap: { "Leve": "HIDROCELE LEVE.", "Severo": "HIDROCELE SEVERO." } }
  ]
});
