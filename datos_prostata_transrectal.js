/* Estudio: Próstata Transrectal. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "prostata_transrectal",
  "title": "Próstata Transrectal",
  "icon": "fa-solid fa-venus",
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "normalSections": {
    "header": "SONOGRAFÍA PÉLVICA TRANSRECTAL",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR ENDOCAVITARIO, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, IDENTIFICÁNDOSE:",
    "prostata": "PRÓSTATA: MIDE {prost_cm} CM, CON UN VOLUMEN APROXIMADO DE {prost_cc} CC, DE BORDES REGULARES, HOMOGÉNEA.",
    "vesiculas": "VESÍCULAS SEMINALES: DE BORDES REGULARES, HOMOGÉNEAS.",
    "vejiga": "VEJIGA: ANECOICA, DISTENDIDA, DE PAREDES FINAS, CON UN VOLUMEN PRE MICCIÓN DE {vpre} CC Y POST MICCIÓN DE {vpost} CC.",
    "liquido": "SIN EVIDENCIA DE LÍQUIDO LIBRE EN CAVIDAD PÉLVICA AL MOMENTO DEL ESTUDIO.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nSIN HALLAZGOS PATOLÓGICOS AL MOMENTO DEL ESTUDIO.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "prost_cm",
      "label": "Próstata (cm)",
      "default": ""
    },
    {
      "id": "prost_cc",
      "label": "Volumen prostático (cc)",
      "default": ""
    },
    {
      "id": "vpre",
      "label": "Volumen pre miccional (cc)",
      "default": ""
    },
    {
      "id": "vpost",
      "label": "Volumen post miccional (cc)",
      "default": ""
    },
    {
      "id": "les_mm",
      "label": "Lesión (mm)",
      "default": ""
    },
    {
      "id": "pared_v",
      "label": "Pared vejiga (mm)",
      "default": ""
    }
  ],
  "findings": [
    {
      "id": "hpb",
      "category": "Próstata",
      "label": "Hiperplasia prostática benigna",
      "type": "checkbox",
      "replacesKey": "prostata",
      "textActive": "PROSTATA: Aumentada de tamaño ({prost_cm} mm; {prost_cc} g), de contornos regulares y ecoestructura heterogénea, con protrusión del lóbulo medio hacia la vejiga.",
      "conclusionText": "HIPERPLASIA PROSTATICA BENIGNA ({prost_cc} G)."
    },
    {
      "id": "calc_prost",
      "category": "Próstata",
      "label": "Calcificaciones prostáticas",
      "type": "checkbox",
      "replacesKey": "prostata",
      "textActive": "PROSTATA: Tamaño conservado ({prost_cc} g) con focos ecogénicos puntiformes en la zona periuretral.",
      "conclusionText": "CALCIFICACIONES PROSTATICAS."
    },
    {
      "id": "quiste_prost",
      "category": "Próstata",
      "label": "Quiste prostático",
      "type": "checkbox",
      "replacesKey": "prostata",
      "textActive": "PROSTATA: Imagen anecoica de {les_mm} mm, de paredes finas.",
      "conclusionText": "QUISTE PROSTATICO DE {les_mm} MM."
    },
    {
      "id": "prostatitis",
      "category": "Próstata",
      "label": "Prostatitis (patrón)",
      "type": "checkbox",
      "replacesKey": "prostata",
      "textActive": "PROSTATA: Aumentada de tamaño, hipoecoica, con vascularización aumentada.",
      "conclusionText": "SIGNOS ECOGRAFICOS DE PROSTATITIS. CORRELACIONAR CLINICAMENTE."
    },
    {
      "id": "lesion_prost",
      "category": "Próstata",
      "label": "Lesión hipoecoica focal",
      "type": "checkbox",
      "replacesKey": "prostata",
      "textActive": "PROSTATA: Área hipoecoica focal de {les_mm} mm, de límites mal definidos, en zona periférica.",
      "conclusionText": "LESION PROSTATICA FOCAL DE {les_mm} MM. SE SUGIERE PSA Y RM."
    },
    {
      "id": "retencion",
      "category": "Vejiga",
      "label": "Residuo postmiccional",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: RESIDUO POSTMICCIONAL DE {vpost} CC.",
      "conclusionText": "RESIDUO POSTMICCIONAL DE {vpost} ML."
    },
    {
      "id": "trabeculada",
      "category": "Vejiga",
      "label": "Vejiga trabeculada / cistitis",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: Pared engrosada ({pared_v} mm) con trabeculación y contenido con ecos en suspensión.",
      "conclusionText": "ENGROSAMIENTO PARIETAL VESICAL ({pared_v} MM)."
    },
    {
      "id": "lit_v",
      "category": "Vejiga",
      "label": "Litiasis vesical",
      "type": "checkbox",
      "replacesKey": "vejiga",
      "textActive": "VEJIGA: Imagen hiperecogénica móvil con sombra acústica de {les_mm} mm.",
      "conclusionText": "LITIASIS VESICAL DE {les_mm} MM."
    },
    {
      "id": "cmp_06_3",
      "category": "Compendio · Próstata",
      "label": "Cambios parenquimatosos en un lóbulo de la próstata",
      "type": "checkbox",
      "replacesKey": "cmp_06_3",
      "textActive": "CAMBIOS PARENQUIMATOSOS EN UN LÓBULO DE LA PRÓSTATA: HETEROGÉNEO, CON AUMENTO DEL GRADO ECOGÉNICO EN SEGMENTO SUPERIOR DEL LÓBULO PROSTÁTICO IZQUIERDO.",
      "conclusionText": "CAMBIOS PARENQUIMATOSOS EN UN LÓBULO DE LA PRÓSTATA."
    },
    {
      "id": "cmp_06_4",
      "category": "Compendio · Próstata",
      "label": "Prostatectomia",
      "type": "checkbox",
      "replacesKey": "cmp_06_4",
      "textActive": "PROSTATECTOMIA: ZONA CENTRAL DE LA PRÓSTATA AUSENTE POR CIRUGÍA PREVIA.",
      "conclusionText": "PROSTATECTOMIA."
    }
  ],
  "lesiones": [
    {
      "id": "pro",
      "label": "Lesiones prostáticas",
      "seccion": "prostata",
      "pref": "PRÓSTATA",
      "sust": "LESIONES",
      "plural": "LESIONES PROSTÁTICAS",
      "tipos": [
        "Quiste",
        "Calcificación",
        "Nódulo hipoecoico"
      ],
      "ubic": "Ubicación",
      "base": "MIDE {prost_cm} CM, CON UN VOLUMEN APROXIMADO DE {prost_cc} CC, DE BORDES REGULARES, HOMOGÉNEA."
    },
    {
      "id": "vej",
      "label": "Lesiones vesicales",
      "seccion": "vejiga",
      "pref": "VEJIGA",
      "sust": "LESIONES",
      "plural": "LESIONES VESICALES",
      "tipos": [
        "Litiasis (cálculo)",
        "Pólipo / masa",
        "Divertículo"
      ],
      "ubic": "Ubicación",
      "base": "ANECOICA, DISTENDIDA, DE PAREDES FINAS, CON UN VOLUMEN PRE MICCIÓN DE {vpre} CC Y POST MICCIÓN DE {vpost} CC."
    }
  ]
});
