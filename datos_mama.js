/* Estudio: Mama. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "mama",
  "title": "Mama",
  "icon": "fa-solid fa-ribbon",
  "normalSections": {
    "header": "SONOGRAFIA MAMARIA BILATERAL",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR LINEAL DE ALTA FRECUENCIA, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, IDENTIFICÁNDOSE.",
    "mama_d": "MAMA DERECHA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo, sin nódulos, quistes ni distorsión arquitectural. Conductos de calibre normal.",
    "mama_i": "MAMA IZQUIERDA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo, sin nódulos, quistes ni distorsión arquitectural. Conductos de calibre normal.",
    "axila_d": "AXILA DERECHA: Sin adenopatías de aspecto patológico.",
    "axila_i": "AXILA IZQUIERDA: Sin adenopatías de aspecto patológico.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nESTUDIO ULTRASONOGRAFICO MAMARIO BILATERAL SIN EVIDENCIA DE LESIONES. BI-RADS 1.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "mm_d",
      "label": "Lesión MD (mm)",
      "default": "12"
    },
    {
      "id": "mm_i",
      "label": "Lesión MI (mm)",
      "default": "12"
    },
    {
      "id": "loc_d",
      "label": "Ubic. MD (horario)",
      "default": "3 H"
    },
    {
      "id": "loc_i",
      "label": "Ubic. MI (horario)",
      "default": "9 H"
    },
    {
      "id": "axi_d",
      "label": "Ganglio axilar derecho (mm)",
      "default": ""
    },
    {
      "id": "axi_i",
      "label": "Ganglio axilar izquierdo (mm)",
      "default": ""
    },
    {
      "id": "med",
      "label": "Medida de la lesión (cm)",
      "default": ""
    }
  ],
  "findings": [
    {
      "id": "quiste_d",
      "category": "Mama derecha",
      "label": "Quiste simple",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Imagen anecoica, bien delimitada, con refuerzo acústico posterior, de {mm_d} mm en {loc_d}.",
      "conclusionText": "QUISTE SIMPLE DE {mm_d} MM EN MAMA DERECHA ({loc_d}). BI-RADS 2."
    },
    {
      "id": "fibro_d",
      "category": "Mama derecha",
      "label": "Fibroadenoma",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Nódulo sólido ovalado, hipoecoico, paralelo a la piel, de márgenes circunscritos, de {mm_d} mm en {loc_d}.",
      "conclusionText": "NODULO SOLIDO COMPATIBLE CON FIBROADENOMA DE {mm_d} MM EN MAMA DERECHA ({loc_d}). BI-RADS 3."
    },
    {
      "id": "sosp_d",
      "category": "Mama derecha",
      "label": "Nódulo sospechoso",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Nódulo sólido hipoecoico de {mm_d} mm en {loc_d}, de márgenes irregulares/espiculados, más alto que ancho y sombra acústica posterior.",
      "conclusionText": "NODULO SOSPECHOSO DE {mm_d} MM EN MAMA DERECHA ({loc_d}). BI-RADS 4/5. SE SUGIERE BIOPSIA."
    },
    {
      "id": "ectasia_d",
      "category": "Mama derecha",
      "label": "Ectasia ductal",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos retroareolares dilatados con contenido anecoico/ecos de bajo nivel, sin masa intraductal.",
      "conclusionText": "ECTASIA DUCTAL EN MAMA DERECHA."
    },
    {
      "id": "absceso_d",
      "category": "Mama derecha",
      "label": "Colección / absceso",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Colección hipoecoica heterogénea de {mm_d} mm en {loc_d}, con engrosamiento de la piel y aumento de la ecogenicidad del tejido adyacente.",
      "conclusionText": "COLECCION COMPATIBLE CON ABSCESO MAMARIO DERECHA DE {mm_d} MM."
    },
    {
      "id": "ginec_d",
      "category": "Mama derecha",
      "label": "Cambios fibroquísticos",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Piel y tejido celular subcutáneo normales. Parénquima de ecogenicidad heterogénea con múltiples microquistes y áreas de fibrosis, sin masas sólidas.",
      "conclusionText": "CAMBIOS FIBROQUISTICOS EN MAMA DERECHA. BI-RADS 2."
    },
    {
      "id": "quiste_i",
      "category": "Mama izquierda",
      "label": "Quiste simple",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Imagen anecoica, bien delimitada, con refuerzo acústico posterior, de {mm_i} mm en {loc_i}.",
      "conclusionText": "QUISTE SIMPLE DE {mm_i} MM EN MAMA IZQUIERDA ({loc_i}). BI-RADS 2."
    },
    {
      "id": "fibro_i",
      "category": "Mama izquierda",
      "label": "Fibroadenoma",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Nódulo sólido ovalado, hipoecoico, paralelo a la piel, de márgenes circunscritos, de {mm_i} mm en {loc_i}.",
      "conclusionText": "NODULO SOLIDO COMPATIBLE CON FIBROADENOMA DE {mm_i} MM EN MAMA IZQUIERDA ({loc_i}). BI-RADS 3."
    },
    {
      "id": "sosp_i",
      "category": "Mama izquierda",
      "label": "Nódulo sospechoso",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Nódulo sólido hipoecoico de {mm_i} mm en {loc_i}, de márgenes irregulares/espiculados, más alto que ancho y sombra acústica posterior.",
      "conclusionText": "NODULO SOSPECHOSO DE {mm_i} MM EN MAMA IZQUIERDA ({loc_i}). BI-RADS 4/5. SE SUGIERE BIOPSIA."
    },
    {
      "id": "ectasia_i",
      "category": "Mama izquierda",
      "label": "Ectasia ductal",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos retroareolares dilatados con contenido anecoico/ecos de bajo nivel, sin masa intraductal.",
      "conclusionText": "ECTASIA DUCTAL EN MAMA IZQUIERDA."
    },
    {
      "id": "absceso_i",
      "category": "Mama izquierda",
      "label": "Colección / absceso",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Colección hipoecoica heterogénea de {mm_i} mm en {loc_i}, con engrosamiento de la piel y aumento de la ecogenicidad del tejido adyacente.",
      "conclusionText": "COLECCION COMPATIBLE CON ABSCESO MAMARIO IZQUIERDA DE {mm_i} MM."
    },
    {
      "id": "ginec_i",
      "category": "Mama izquierda",
      "label": "Cambios fibroquísticos",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Piel y tejido celular subcutáneo normales. Parénquima de ecogenicidad heterogénea con múltiples microquistes y áreas de fibrosis, sin masas sólidas.",
      "conclusionText": "CAMBIOS FIBROQUISTICOS EN MAMA IZQUIERDA. BI-RADS 2."
    },
    {
      "id": "birads",
      "category": "Clasificación",
      "label": "BI-RADS final",
      "type": "select",
      "options": [
        "Sin clasificar",
        "BI-RADS 1",
        "BI-RADS 2",
        "BI-RADS 3",
        "BI-RADS 4",
        "BI-RADS 5"
      ],
      "replacesKey": null,
      "texts": {},
      "conclusionMap": {
        "BI-RADS 1": "CATEGORIA BI-RADS 1: NEGATIVO.",
        "BI-RADS 2": "CATEGORIA BI-RADS 2: HALLAZGO BENIGNO.",
        "BI-RADS 3": "CATEGORIA BI-RADS 3: PROBABLEMENTE BENIGNO. CONTROL A 6 MESES.",
        "BI-RADS 4": "CATEGORIA BI-RADS 4: SOSPECHOSO. SE SUGIERE BIOPSIA.",
        "BI-RADS 5": "CATEGORIA BI-RADS 5: ALTAMENTE SUGESTIVO DE MALIGNIDAD."
      }
    },
    {
      "id": "implante_d",
      "category": "Mama derecha",
      "label": "Implante mamario",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Prótesis retroglandular/subpectoral de contorno regular, sin signos de rotura intracapsular.",
      "conclusionText": "IMPLANTE MAMARIO DERECHA SIN SIGNOS DE ROTURA."
    },
    {
      "id": "lipoma_d",
      "category": "Mama derecha",
      "label": "Lipoma / nódulo graso",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Nódulo isoecoico a la grasa, ovalado, de {mm_d} mm.",
      "conclusionText": "NODULO COMPATIBLE CON LIPOMA DE {mm_d} MM. BI-RADS 2."
    },
    {
      "id": "galacto_d",
      "category": "Mama derecha",
      "label": "Galactocele",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Colección con nivel líquido-graso de {mm_d} mm.",
      "conclusionText": "GALACTOCELE EN MAMA DERECHA."
    },
    {
      "id": "implante_i",
      "category": "Mama izquierda",
      "label": "Implante mamario",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Prótesis retroglandular/subpectoral de contorno regular, sin signos de rotura intracapsular.",
      "conclusionText": "IMPLANTE MAMARIO IZQUIERDA SIN SIGNOS DE ROTURA."
    },
    {
      "id": "lipoma_i",
      "category": "Mama izquierda",
      "label": "Lipoma / nódulo graso",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Nódulo isoecoico a la grasa, ovalado, de {mm_i} mm.",
      "conclusionText": "NODULO COMPATIBLE CON LIPOMA DE {mm_i} MM. BI-RADS 2."
    },
    {
      "id": "galacto_i",
      "category": "Mama izquierda",
      "label": "Galactocele",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Colección con nivel líquido-graso de {mm_i} mm.",
      "conclusionText": "GALACTOCELE EN MAMA IZQUIERDA."
    },
    {
      "id": "papiloma",
      "category": "Mama derecha",
      "label": "Papiloma intraductal D",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Nódulo sólido intraductal de {mm_d} mm en conducto dilatado.",
      "conclusionText": "PAPILOMA INTRADUCTAL SOSPECHADO EN MAMA DERECHA. BI-RADS 3/4."
    },
    {
      "id": "papiloma_i",
      "category": "Mama izquierda",
      "label": "Papiloma intraductal I",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Nódulo sólido intraductal de {mm_i} mm en conducto dilatado.",
      "conclusionText": "PAPILOMA INTRADUCTAL SOSPECHADO EN MAMA IZQUIERDA. BI-RADS 3/4."
    },
    {
      "id": "adenomeg_d",
      "category": "Axila derecha",
      "label": "Ganglio axilar / adenomegalia",
      "type": "checkbox",
      "replacesKey": "axila_d",
      "textActive": "AXILA DERECHA: Ganglio de {axi_d} mm con engrosamiento cortical y pérdida del hilio graso.",
      "conclusionText": "ADENOMEGALIA AXILAR DERECHA DE {axi_d} MM."
    },
    {
      "id": "ganglio_im_d",
      "category": "Mama derecha",
      "label": "Ganglio intramamario",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Ganglio intramamario de {mm_d} mm, ovalado, con hilio graso conservado.",
      "conclusionText": "GANGLIO INTRAMAMARIO EN MAMA DERECHA. BI-RADS 2."
    },
    {
      "id": "adenomeg_i",
      "category": "Axila izquierda",
      "label": "Ganglio axilar / adenomegalia",
      "type": "checkbox",
      "replacesKey": "axila_i",
      "textActive": "AXILA IZQUIERDA: Ganglio de {axi_i} mm con engrosamiento cortical y pérdida del hilio graso.",
      "conclusionText": "ADENOMEGALIA AXILAR IZQUIERDA DE {axi_i} MM."
    },
    {
      "id": "ganglio_im_i",
      "category": "Mama izquierda",
      "label": "Ganglio intramamario",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal. Ganglio intramamario de {mm_i} mm, ovalado, con hilio graso conservado.",
      "conclusionText": "GANGLIO INTRAMAMARIO EN MAMA IZQUIERDA. BI-RADS 2."
    },
    {
      "id": "mastitis_d",
      "category": "Mama derecha",
      "label": "Mastitis (patrón inflamatorio)",
      "type": "checkbox",
      "replacesKey": "mama_d",
      "textActive": "MAMA DERECHA: Piel con engrosamiento e hiperecogenicidad del tejido celular subcutáneo por edema. Parénquima de ecogenicidad heterogénea con áreas hipoecoicas mal definidas e hipervascularización al Doppler color, sin colecciones definidas.",
      "conclusionText": "SIGNOS ECOGRAFICOS DE MASTITIS DERECHA."
    },
    {
      "id": "mastitis_i",
      "category": "Mama izquierda",
      "label": "Mastitis (patrón inflamatorio)",
      "type": "checkbox",
      "replacesKey": "mama_i",
      "textActive": "MAMA IZQUIERDA: Piel con engrosamiento e hiperecogenicidad del tejido celular subcutáneo por edema. Parénquima de ecogenicidad heterogénea con áreas hipoecoicas mal definidas e hipervascularización al Doppler color, sin colecciones definidas.",
      "conclusionText": "SIGNOS ECOGRAFICOS DE MASTITIS IZQUIERDA."
    },
    {
      "id": "cmp_08_1",
      "category": "Compendio · Mama",
      "label": "Ganglio",
      "type": "checkbox",
      "replacesKey": "cmp_08_1",
      "textActive": "SE EVIDENCIA EN LA REGIÓN AXILAR DERECHA, UNA IMAGEN HIPOECOICA, CON CENTRO ECOGÉNICO, OVALADA, QUE MIDE {med} CM.",
      "conclusionText": "GANGLIO."
    },
    {
      "id": "cmp_08_2",
      "category": "Compendio · Mama",
      "label": "Ganglios",
      "type": "checkbox",
      "replacesKey": "cmp_08_2",
      "textActive": "SE EVIDENCIA EN AMBAS REGIONES AXILARES, DOS IMÁGENES HIPOECOICAS, CON CENTRO ECOGÉNICO, OVALADAS, QUE MIDEN {med} CM.",
      "conclusionText": "GANGLIOS."
    },
    {
      "id": "cmp_08_5",
      "category": "Compendio · Mama",
      "label": "Hidroadenitis supurativa",
      "type": "checkbox",
      "replacesKey": "cmp_08_5",
      "textActive": "SE OBSERVA EN AXILAR DERECHA UNA IMAGEN HIPOECOGÉNICA, DE BORDES IRREGULARES, CON ECOS INTERNOS, QUE MIDE {med} CM, TEJIDO CELULAR SUBCUTANEO HETEROGÉNEO.",
      "conclusionText": "HIDROADENITIS SUPURATIVA."
    },
    {
      "id": "cmp_08_6",
      "category": "Compendio · Mama",
      "label": "Adenopatía axilar bilateral",
      "type": "checkbox",
      "replacesKey": "cmp_08_6",
      "textActive": "ADENOPATÍA AXILAR BILATERAL: SIN CENTRO ECOGÉNICO.",
      "conclusionText": "ADENOPATÍA AXILAR BILATERAL."
    },
    {
      "id": "cmp_08_7",
      "category": "Compendio · Mama",
      "label": "Tejido mamario",
      "type": "checkbox",
      "replacesKey": "cmp_08_7",
      "textActive": "PRESENCIA DE TEJIDO MAMARIO EN AMBAS REGIONES AXILARES.",
      "conclusionText": "TEJIDO MAMARIO."
    },
    {
      "id": "cmp_08_10",
      "category": "Compendio · Mama",
      "label": "Hamartoma",
      "type": "checkbox",
      "replacesKey": "cmp_08_10",
      "textActive": "SE VISUALIZA IMAGEN ISOECOGÉNICA, CIRCUNSCRITA, A NIVEL DEL TEJIDO MAMARIO ENGROSADO, QUE MIDE {med} CM.",
      "conclusionText": "HAMARTOMA."
    },
    {
      "id": "cmp_08_11",
      "category": "Compendio · Mama",
      "label": "Hidroadenitis",
      "type": "checkbox",
      "replacesKey": "cmp_08_11",
      "textActive": "SE EVIDENCIA EN REGIÓN AXILAR DERECHA, UNA IMAGEN HIPOECOICA, CON ECOS EN SU INTERIOR, QUE MIDE {med} CM.",
      "conclusionText": "HIDROADENITIS."
    },
    {
      "id": "rep_ginecomastia_bil",
      "category": "Compendio · Mama",
      "label": "Ginecomastia bilateral",
      "type": "checkbox",
      "replacesKey": "rep_ginecomastia_bil",
      "textActive": "A NIVEL DE PARTES BLANDAS DE AMBAS TETILLAS SE OBSERVA PRESENCIA DE TEJIDO GRASO, CON DATOS DE INFLAMACIÓN.",
      "conclusionText": "GINECOMASTIA BILATERAL."
    },
    {
      "id": "rep_hidradenitis_axilar",
      "category": "Compendio · Mama",
      "label": "Hidradenitis supurativa axilar derecha",
      "type": "checkbox",
      "replacesKey": "rep_hidradenitis_axilar",
      "textActive": "SE OBSERVA EN LA REGIÓN AXILAR DERECHA UNA IMAGEN HIPOECOGÉNICA, DE BORDES IRREGULARES, CON ECOS INTERNOS, QUE MIDE {med} CM; TEJIDO CELULAR SUBCUTÁNEO HETEROGÉNEO.",
      "conclusionText": "HIDRADENITIS SUPURATIVA AXILAR DERECHA."
    }
  ],
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "lesiones": [
    {
      "id": "md",
      "label": "Lesiones mama derecha",
      "seccion": "mama_d",
      "pref": "MAMA DERECHA",
      "sust": "LESIONES",
      "plural": "LESIONES EN MAMA DERECHA",
      "tipos": [
        "Quiste simple",
        "Quiste complicado",
        "Nódulo sólido (fibroadenoma)",
        "Nódulo sólido sospechoso",
        "Ganglio intramamario",
        "Lipoma",
        "Galactocele",
        "Colección / absceso"
      ],
      "ubic": "Horario / cuadrante / distancia al pezón",
      "base": "Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal.",
      "fam": "mama",
      "famPlural": "NÓDULOS MAMARIOS",
      "kinds": [
        [
          "^Quiste",
          "QUISTES MAMARIOS"
        ],
        [
          "^Ganglio",
          "GANGLIOS INTRAMAMARIOS"
        ],
        [
          "^Lipoma",
          "LIPOMAS MAMARIOS"
        ]
      ]
    },
    {
      "id": "mi",
      "label": "Lesiones mama izquierda",
      "seccion": "mama_i",
      "pref": "MAMA IZQUIERDA",
      "sust": "LESIONES",
      "plural": "LESIONES EN MAMA IZQUIERDA",
      "tipos": [
        "Quiste simple",
        "Quiste complicado",
        "Nódulo sólido (fibroadenoma)",
        "Nódulo sólido sospechoso",
        "Ganglio intramamario",
        "Lipoma",
        "Galactocele",
        "Colección / absceso"
      ],
      "ubic": "Horario / cuadrante / distancia al pezón",
      "base": "Piel y tejido celular subcutáneo normales. Parénquima fibroglandular homogéneo. Conductos de calibre normal.",
      "fam": "mama",
      "famPlural": "NÓDULOS MAMARIOS",
      "kinds": [
        [
          "^Quiste",
          "QUISTES MAMARIOS"
        ],
        [
          "^Ganglio",
          "GANGLIOS INTRAMAMARIOS"
        ],
        [
          "^Lipoma",
          "LIPOMAS MAMARIOS"
        ]
      ]
    },
    {
      "id": "ad",
      "label": "Ganglios axila derecha",
      "seccion": "axila_d",
      "pref": "AXILA DERECHA",
      "sust": "GANGLIOS",
      "plural": "GANGLIOS AXILARES DERECHOS",
      "tipos": [
        "Ganglio reactivo",
        "Ganglio con engrosamiento cortical",
        "Ganglio sospechoso"
      ],
      "ubic": "Ubicación",
      "base": "",
      "fam": "axila",
      "famPlural": "GANGLIOS AXILARES",
      "kinds": []
    },
    {
      "id": "ai",
      "label": "Ganglios axila izquierda",
      "seccion": "axila_i",
      "pref": "AXILA IZQUIERDA",
      "sust": "GANGLIOS",
      "plural": "GANGLIOS AXILARES IZQUIERDOS",
      "tipos": [
        "Ganglio reactivo",
        "Ganglio con engrosamiento cortical",
        "Ganglio sospechoso"
      ],
      "ubic": "Ubicación",
      "base": "",
      "fam": "axila",
      "famPlural": "GANGLIOS AXILARES",
      "kinds": []
    }
  ]
});
