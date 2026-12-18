/* Estudio: Tiroides. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "tiroides",
  "title": "Tiroides",
  "icon": "fa-solid fa-neck",
  "normalSections": {
    "header": "SONOGRAFIA DE TIROIDES",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR LINEAL DE ALTA FRECUENCIA, OBTENIENDO IMÁGENES EN ESCALA DE GRISES Y DOPPLER COLOR, IDENTIFICÁNDOSE.",
    "glandula": "TIROIDES: Glándula de situación, forma y tamaño normales. Lóbulo derecho {td_vol} mL e izquierdo {ti_vol} mL; istmo de {istmo} mm. Ecogenicidad homogénea con vascularización habitual.",
    "nodulos": "No se identifican nódulos ni lesiones focales.",
    "cuello": "REGIONES CERVICALES: Sin adenopatías de aspecto patológico.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nESTUDIO ULTRASONOGRAFICO DE TIROIDES DENTRO DE LIMITES NORMALES.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "td_vol",
      "label": "Vol. LTD (mL)",
      "default": "6"
    },
    {
      "id": "ti_vol",
      "label": "Vol. LTI (mL)",
      "default": "6"
    },
    {
      "id": "istmo",
      "label": "Istmo (mm)",
      "default": "3"
    },
    {
      "id": "nod_mm",
      "label": "Nódulo (mm)",
      "default": "12"
    },
    {
      "id": "nod_loc",
      "label": "Ubicación",
      "default": "lóbulo derecho"
    },
    {
      "id": "ganglio_mm",
      "label": "Ganglio (mm)",
      "default": "10"
    },
    {
      "id": "les_mm",
      "label": "Lesión (mm)",
      "default": "20"
    },
    {
      "id": "niv",
      "label": "Nivel ganglionar",
      "default": "IIA derecho"
    },
    {
      "id": "nod_d",
      "label": "Nódulo derecho (mm)",
      "default": ""
    },
    {
      "id": "nod_i",
      "label": "Nódulo izquierdo (mm)",
      "default": ""
    }
  ],
  "findings": [
    {
      "id": "bocio_dif",
      "category": "Glándula",
      "label": "Bocio difuso",
      "type": "checkbox",
      "replacesKey": "glandula",
      "textActive": "TIROIDES: Aumentada de tamaño de forma difusa (LTD {td_vol} mL, LTI {ti_vol} mL), contornos regulares y ecoestructura homogénea.",
      "conclusionText": "BOCIO DIFUSO."
    },
    {
      "id": "bocio_mn",
      "category": "Glándula",
      "label": "Bocio multinodular",
      "type": "checkbox",
      "replacesKey": "glandula",
      "textActive": "TIROIDES: Aumentada de tamaño, de contornos lobulados, con múltiples nódulos de ecoestructura variable en ambos lóbulos.",
      "conclusionText": "BOCIO MULTINODULAR."
    },
    {
      "id": "tiroiditis",
      "category": "Glándula",
      "label": "Tiroiditis crónica (patrón)",
      "type": "checkbox",
      "replacesKey": "glandula",
      "textActive": "TIROIDES: Tamaño variable, ecogenicidad difusamente disminuida con ecoestructura heterogénea y fina trabeculación fibrosa.",
      "conclusionText": "HALLAZGOS COMPATIBLES CON TIROIDITIS CRONICA. CORRELACIONAR CON PERFIL TIROIDEO."
    },
    {
      "id": "hipervasc",
      "category": "Glándula",
      "label": "Hipervascularización difusa",
      "type": "checkbox",
      "replacesKey": "glandula",
      "textActive": "TIROIDES: Glándula con ecogenicidad disminuida e hipervascularización difusa al Doppler color (patrón de inferno tiroideo).",
      "conclusionText": "HIPERVASCULARIZACION TIROIDEA DIFUSA. CORRELACION CLINICA Y BIOQUIMICA."
    },
    {
      "id": "atrofia",
      "category": "Glándula",
      "label": "Glándula atrófica",
      "type": "checkbox",
      "replacesKey": "glandula",
      "textActive": "TIROIDES: Disminuida de tamaño (LTD {td_vol} mL, LTI {ti_vol} mL), de ecoestructura heterogénea.",
      "conclusionText": "GLANDULA TIROIDEA DE TAMAÑO REDUCIDO."
    },
    {
      "id": "nod_solido",
      "category": "Nódulos",
      "label": "Nódulo sólido hipoecoico",
      "type": "checkbox",
      "replacesKey": "nodulos",
      "textActive": "NODULO: Sólido, hipoecoico, de {nod_mm} mm en {nod_loc}, bordes bien definidos, más ancho que alto.",
      "conclusionText": "NODULO TIROIDEO SOLIDO HIPOECOICO DE {nod_mm} MM EN {nod_loc}."
    },
    {
      "id": "nod_quistico",
      "category": "Nódulos",
      "label": "Nódulo quístico / coloide",
      "type": "checkbox",
      "replacesKey": "nodulos",
      "textActive": "NODULO: Anecoico con refuerzo acústico posterior y ecos puntiformes en cola de cometa, de {nod_mm} mm en {nod_loc}.",
      "conclusionText": "NODULO QUISTICO/COLOIDE DE {nod_mm} MM EN {nod_loc}."
    },
    {
      "id": "nod_mixto",
      "category": "Nódulos",
      "label": "Nódulo mixto",
      "type": "checkbox",
      "replacesKey": "nodulos",
      "textActive": "NODULO: Mixto (sólido-quístico), de {nod_mm} mm en {nod_loc}, contornos regulares.",
      "conclusionText": "NODULO TIROIDEO MIXTO DE {nod_mm} MM EN {nod_loc}."
    },
    {
      "id": "nod_isoeco",
      "category": "Nódulos",
      "label": "Nódulo isoecoico / espongiforme",
      "type": "checkbox",
      "replacesKey": "nodulos",
      "textActive": "NODULO: Isoecoico, bien delimitado, con halo periférico, de {nod_mm} mm en {nod_loc}.",
      "conclusionText": "NODULO TIROIDEO ISOECOICO DE {nod_mm} MM EN {nod_loc}."
    },
    {
      "id": "microcalc",
      "category": "Nódulos",
      "label": "Microcalcificaciones",
      "type": "checkbox",
      "replacesKey": "nodulos",
      "textActive": "NODULO: Sólido hipoecoico de {nod_mm} mm en {nod_loc} con focos ecogénicos puntiformes (microcalcificaciones) y márgenes irregulares.",
      "conclusionText": "NODULO CON CARACTERISTICAS SOSPECHOSAS. SE SUGIERE PAAF."
    },
    {
      "id": "adenopatias",
      "category": "Cuello",
      "label": "Adenopatías cervicales",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "REGIONES CERVICALES: Ganglio de {ganglio_mm} mm de eje corto con pérdida del hilio graso y aspecto reactivo/sospechoso.",
      "conclusionText": "ADENOPATIA CERVICAL DE {ganglio_mm} MM."
    },
    {
      "id": "ausencia_lobulo",
      "category": "Glándula",
      "label": "Ausencia de lóbulo (hemitiroidectomía)",
      "type": "checkbox",
      "replacesKey": "glandula",
      "textActive": "TIROIDES: Lecho quirúrgico sin lóbulo identificable. Lóbulo remanente de ecoestructura homogénea.",
      "conclusionText": "ESTADO POSTQUIRURGICO TIROIDEO (HEMITIROIDECTOMIA)."
    },
    {
      "id": "tirads",
      "category": "Clasificación",
      "label": "ACR TI-RADS",
      "type": "select",
      "options": [
        "Sin clasificar",
        "TR1 (benigno)",
        "TR2 (no sospechoso)",
        "TR3 (levemente sospechoso)",
        "TR4 (moderadamente sospechoso)",
        "TR5 (altamente sospechoso)"
      ],
      "replacesKey": null,
      "texts": {},
      "conclusionMap": {
        "TR1 (benigno)": "ACR TI-RADS 1: BENIGNO.",
        "TR2 (no sospechoso)": "ACR TI-RADS 2: NO SOSPECHOSO.",
        "TR3 (levemente sospechoso)": "ACR TI-RADS 3: LEVEMENTE SOSPECHOSO.",
        "TR4 (moderadamente sospechoso)": "ACR TI-RADS 4: MODERADAMENTE SOSPECHOSO.",
        "TR5 (altamente sospechoso)": "ACR TI-RADS 5: ALTAMENTE SOSPECHOSO."
      }
    },
    {
      "id": "subaguda",
      "category": "Glándula",
      "label": "Tiroiditis subaguda (patrón)",
      "type": "checkbox",
      "replacesKey": "glandula",
      "textActive": "TIROIDES: Áreas focales hipoecoicas mal delimitadas, dolorosas a la compresión, con vascularización disminuida.",
      "conclusionText": "HALLAZGOS COMPATIBLES CON TIROIDITIS SUBAGUDA."
    },
    {
      "id": "tirogloso",
      "category": "Cuello",
      "label": "Quiste tirogloso",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "REGIONES CERVICALES: Imagen quística de {les_mm} mm en línea media, a nivel del hueso hioides.",
      "conclusionText": "QUISTE DEL CONDUCTO TIROGLOSO DE {les_mm} MM."
    },
    {
      "id": "paratiroides",
      "category": "Cuello",
      "label": "Posible adenoma paratiroideo",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "REGIONES CERVICALES: Nódulo hipoecoico ovalado de {les_mm} mm posterior al lóbulo tiroideo.",
      "conclusionText": "LESION COMPATIBLE CON ADENOMA PARATIROIDEO. CORRELACIONAR CON PTH."
    },
    {
      "id": "gang_react",
      "category": "Ganglios cervicales",
      "label": "Ganglios reactivos",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "REGIONES CERVICALES: Ganglios ovalados en nivel {niv}, de hasta {ganglio_mm} mm de eje corto, con hilio graso conservado y corteza fina.",
      "conclusionText": "GANGLIOS CERVICALES DE ASPECTO REACTIVO EN NIVEL {niv}."
    },
    {
      "id": "gang_sosp",
      "category": "Ganglios cervicales",
      "label": "Ganglios sospechosos",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "REGIONES CERVICALES: Ganglios redondeados en nivel {niv}, de hasta {ganglio_mm} mm, sin hilio graso, con corteza engrosada e hipervascularización periférica.",
      "conclusionText": "GANGLIOS CERVICALES DE ASPECTO SOSPECHOSO EN NIVEL {niv} ({ganglio_mm} MM). SE SUGIERE PAAF."
    },
    {
      "id": "gang_necro",
      "category": "Ganglios cervicales",
      "label": "Ganglio quístico / necrótico",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "REGIONES CERVICALES: Ganglio de {ganglio_mm} mm en nivel {niv} con áreas quísticas y focos ecogénicos puntiformes.",
      "conclusionText": "GANGLIO CERVICAL CON CAMBIOS QUISTICOS/NECROTICOS EN NIVEL {niv}. SOSPECHA DE METASTASIS."
    },
    {
      "id": "gang_inf",
      "category": "Ganglios cervicales",
      "label": "Linfadenitis aguda",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "REGIONES CERVICALES: Ganglios aumentados de tamaño en nivel {niv} (hasta {ganglio_mm} mm), hipoecoicos, con edema perinodal e hilio conservado.",
      "conclusionText": "LINFADENITIS CERVICAL EN NIVEL {niv}."
    },
    {
      "id": "gang_conglo",
      "category": "Ganglios cervicales",
      "label": "Conglomerado ganglionar",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "REGIONES CERVICALES: Conglomerado de ganglios en nivel {niv}, de {ganglio_mm} mm, con pérdida del hilio.",
      "conclusionText": "CONGLOMERADO GANGLIONAR CERVICAL EN NIVEL {niv}. SE SUGIERE TC/BIOPSIA."
    },
    {
      "id": "quiste_bran",
      "category": "Cuello",
      "label": "Quiste branquial",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "REGIONES CERVICALES: Imagen quística de {les_mm} mm, anterior al esternocleidomastoideo.",
      "conclusionText": "QUISTE BRANQUIAL DE {les_mm} MM."
    },
    {
      "id": "lipoma_cerv",
      "category": "Cuello",
      "label": "Lipoma cervical",
      "type": "checkbox",
      "replacesKey": "cuello",
      "textActive": "REGIONES CERVICALES: Nódulo subcutáneo isoecoico de {les_mm} mm.",
      "conclusionText": "LIPOMA CERVICAL DE {les_mm} MM."
    },
    {
      "id": "nod_bil",
      "category": "Nódulos",
      "label": "Nódulos bilaterales",
      "type": "checkbox",
      "replacesKey": "nodulos",
      "textActive": "NODULOS: Múltiples nódulos en ambos lóbulos tiroideos, el mayor de {nod_mm} mm.",
      "conclusionText": "NODULOS TIROIDEOS BILATERALES."
    },
    {
      "id": "quiste_ld",
      "category": "Nódulos",
      "label": "Quiste lóbulo derecho",
      "type": "checkbox",
      "replacesKey": "nodulos",
      "textActive": "NODULOS: Imagen quística anecoica de {nod_d} mm en el lóbulo derecho.",
      "conclusionText": "QUISTE TIROIDEO DERECHO DE {nod_d} MM."
    },
    {
      "id": "quiste_li",
      "category": "Nódulos",
      "label": "Quiste lóbulo izquierdo",
      "type": "checkbox",
      "replacesKey": "nodulos",
      "textActive": "NODULOS: Imagen quística anecoica de {nod_i} mm en el lóbulo izquierdo.",
      "conclusionText": "QUISTE TIROIDEO IZQUIERDO DE {nod_i} MM."
    },
    {
      "id": "quiste_bil",
      "category": "Nódulos",
      "label": "Quistes bilaterales",
      "type": "checkbox",
      "replacesKey": "nodulos",
      "textActive": "NODULOS: Imágenes quísticas anecoicas en ambos lóbulos, la mayor de {nod_mm} mm.",
      "conclusionText": "QUISTES TIROIDEOS BILATERALES."
    },
    {
      "id": "cmp_09_2",
      "category": "Compendio · Tiroides",
      "label": "Hallazgos a favor de fibromatosis",
      "type": "checkbox",
      "replacesKey": "cmp_09_2",
      "textActive": "SE OBSERVA ENGROSAMIENTO DEL MÚSCULO ESTERNOCLEIDOMASTOIDEO IZQUIERDO A NIVEL DE LA BASE DEL CUELLO.",
      "conclusionText": "HALLAZGOS A FAVOR DE FIBROMATOSIS."
    },
    {
      "id": "cmp_09_3",
      "category": "Compendio · Tiroides",
      "label": "Cambios parenquimatoso tiroides",
      "type": "checkbox",
      "replacesKey": "cmp_09_3",
      "textActive": "SE VISUALIZA GLÁNDULA HETEROGÉNEA CON MULTIPLES FOCO HIPOECOICOS EN SU INTERIOR Y AUMENTO DE LA VASCULARIDAD.",
      "conclusionText": "CAMBIOS PARENQUIMATOSO TIROIDES."
    },
    {
      "id": "cmp_09_8",
      "category": "Compendio · Tiroides",
      "label": "Deposito graso en receso posterior del cuello, a considerar joroba Dowager",
      "type": "checkbox",
      "replacesKey": "cmp_09_8",
      "textActive": "A NIVEL DE RECESO POSTERIOR DEL CUELLO Y TERCIO SUPERIOR DE ESPALDA, SE VISUALIZA DEPOSITO DE TEJIDO GRASO ABUNDANTE.",
      "conclusionText": "DEPOSITO GRASO EN RECESO POSTERIOR DEL CUELLO, A CONSIDERAR JOROBA DOWAGER."
    },
    {
      "id": "rep_sialolitiasis_d",
      "category": "Compendio · Tiroides",
      "label": "Sialolitiasis derecha",
      "type": "checkbox",
      "replacesKey": "rep_sialolitiasis_d",
      "textActive": "A NIVEL DE LOS CONDUCTOS DE LAS GLÁNDULAS SALIVALES SE OBSERVAN DOS IMÁGENES HIPERECOGÉNICAS, DE ASPECTO CÁLCICO, QUE PRODUCEN CONO DE SOMBRA POSTERIOR, QUE MIDEN {les_mm} MM.",
      "conclusionText": "SIALOLITIASIS DERECHA."
    }
  ],
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "lesiones": [
    {
      "id": "nod",
      "label": "Nódulos tiroideos",
      "seccion": "nodulos",
      "pref": "NÓDULOS",
      "sust": "NÓDULOS",
      "plural": "NÓDULOS TIROIDEOS",
      "tipos": [
        "Nódulo sólido hipoecoico",
        "Nódulo sólido isoecoico",
        "Nódulo sólido hiperecoico",
        "Nódulo quístico",
        "Nódulo mixto (sólido-quístico)",
        "Nódulo espongiforme",
        "Nódulo con microcalcificaciones"
      ],
      "ubic": "Ubicación (polo, tercio)",
      "lados": [
        "Lóbulo derecho",
        "Lóbulo izquierdo",
        "Istmo"
      ],
      "lat": true,
      "base": ""
    },
    {
      "id": "gan",
      "label": "Ganglios cervicales",
      "seccion": "cuello",
      "pref": "REGIONES CERVICALES",
      "sust": "GANGLIOS",
      "plural": "GANGLIOS CERVICALES",
      "tipos": [
        "Ganglio reactivo",
        "Ganglio sospechoso",
        "Ganglio quístico / necrótico"
      ],
      "ubic": "Nivel ganglionar",
      "lados": [
        "Cervical derecha",
        "Cervical izquierda"
      ],
      "lat": true,
      "base": ""
    }
  ]
});
