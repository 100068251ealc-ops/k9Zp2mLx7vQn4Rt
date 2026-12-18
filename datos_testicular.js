/* Estudio: Testicular. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "testicular",
  "title": "Testicular",
  "icon": "fa-solid fa-notes-medical",
  "normalSections": {
    "header": "SONOGRAFIA TESTICULAR",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR LINEAL DE ALTA FRECUENCIA, OBTENIENDO IMÁGENES EN ESCALA DE GRISES Y DOPPLER COLOR, IDENTIFICÁNDOSE.",
    "test_d": "TESTICULO DERECHO: De forma, tamaño ({td} mm) y ecoestructura homogénea normales, con flujo Doppler conservado. Epidídimo normal.",
    "test_i": "TESTICULO IZQUIERDO: De forma, tamaño ({ti} mm) y ecoestructura homogénea normales, con flujo Doppler conservado. Epidídimo normal.",
    "escroto": "ESCROTO: Sin hidrocele, varicocele ni hernia. Piel y túnicas normales.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nESTUDIO ULTRASONOGRAFICO TESTICULAR DENTRO DE LIMITES NORMALES.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "td",
      "label": "Testículo D (mm)",
      "default": "42x25"
    },
    {
      "id": "ti",
      "label": "Testículo I (mm)",
      "default": "42x25"
    },
    {
      "id": "les_d",
      "label": "Lesión D (mm)",
      "default": "10"
    },
    {
      "id": "les_i",
      "label": "Lesión I (mm)",
      "default": "10"
    },
    {
      "id": "var_d",
      "label": "Varicocele derecho (mm)",
      "default": ""
    },
    {
      "id": "var_i",
      "label": "Varicocele izquierdo (mm)",
      "default": ""
    }
  ],
  "findings": [
    {
      "id": "hidro_d",
      "category": "Testículo D",
      "label": "Hidrocele",
      "type": "checkbox",
      "replacesKey": "test_d",
      "textActive": "TESTICULO DERECHO: De tamaño y ecoestructura normales ({td} mm), rodeado de lámina de líquido anecoico.",
      "conclusionText": "HIDROCELE DERECHO."
    },
    {
      "id": "epid_d",
      "category": "Testículo D",
      "label": "Epididimitis / orquitis",
      "type": "checkbox",
      "replacesKey": "test_d",
      "textActive": "TESTICULO DERECHO: Epidídimo aumentado de tamaño, hipoecoico e hipervascular al Doppler, con engrosamiento del escroto.",
      "conclusionText": "SIGNOS DE EPIDIDIMITIS/ORQUITIS DERECHO."
    },
    {
      "id": "masa_d",
      "category": "Testículo D",
      "label": "Masa sólida intratesticular",
      "type": "checkbox",
      "replacesKey": "test_d",
      "textActive": "TESTICULO DERECHO: Lesión sólida hipoecoica de {les_d} mm en el parénquima, con vascularización interna.",
      "conclusionText": "LESION SOLIDA INTRATESTICULAR DERECHO DE {les_d} MM. SE SUGIERE UROLOGIA Y MARCADORES."
    },
    {
      "id": "quiste_ep_d",
      "category": "Testículo D",
      "label": "Quiste de epidídimo",
      "type": "checkbox",
      "replacesKey": "test_d",
      "textActive": "TESTICULO DERECHO: Testículo normal. Imagen quística anecoica de {les_d} mm en cabeza del epidídimo.",
      "conclusionText": "QUISTE EPIDIDIMARIO DERECHO DE {les_d} MM."
    },
    {
      "id": "microlit_d",
      "category": "Testículo D",
      "label": "Microlitiasis",
      "type": "checkbox",
      "replacesKey": "test_d",
      "textActive": "TESTICULO DERECHO: Múltiples focos hiperecogénicos puntiformes sin sombra acústica (cielo estrellado).",
      "conclusionText": "MICROLITIASIS TESTICULAR DERECHO. SE SUGIERE SEGUIMIENTO."
    },
    {
      "id": "torsion_d",
      "category": "Testículo D",
      "label": "Sospecha de torsión",
      "type": "checkbox",
      "replacesKey": "test_d",
      "textActive": "TESTICULO DERECHO: Aumentado de tamaño, heterogéneo, con ausencia de flujo al Doppler color. Cordón espermático en espiral.",
      "conclusionText": "SOSPECHA DE TORSION TESTICULAR DERECHO. URGENCIA QUIRURGICA."
    },
    {
      "id": "vcele_d",
      "category": "Escroto D",
      "label": "Varicocele",
      "type": "checkbox",
      "replacesKey": "test_d",
      "textActive": "TESTICULO DERECHO: Plexo pampiniforme dilatado de {var_d} mm con reflujo en Valsalva.",
      "conclusionText": "VARICOCELE DERECHO ({var_d} MM)."
    },
    {
      "id": "hidro_i",
      "category": "Testículo I",
      "label": "Hidrocele",
      "type": "checkbox",
      "replacesKey": "test_i",
      "textActive": "TESTICULO IZQUIERDO: De tamaño y ecoestructura normales ({ti} mm), rodeado de lámina de líquido anecoico.",
      "conclusionText": "HIDROCELE IZQUIERDO."
    },
    {
      "id": "epid_i",
      "category": "Testículo I",
      "label": "Epididimitis / orquitis",
      "type": "checkbox",
      "replacesKey": "test_i",
      "textActive": "TESTICULO IZQUIERDO: Epidídimo aumentado de tamaño, hipoecoico e hipervascular al Doppler, con engrosamiento del escroto.",
      "conclusionText": "SIGNOS DE EPIDIDIMITIS/ORQUITIS IZQUIERDO."
    },
    {
      "id": "masa_i",
      "category": "Testículo I",
      "label": "Masa sólida intratesticular",
      "type": "checkbox",
      "replacesKey": "test_i",
      "textActive": "TESTICULO IZQUIERDO: Lesión sólida hipoecoica de {les_i} mm en el parénquima, con vascularización interna.",
      "conclusionText": "LESION SOLIDA INTRATESTICULAR IZQUIERDO DE {les_i} MM. SE SUGIERE UROLOGIA Y MARCADORES."
    },
    {
      "id": "quiste_ep_i",
      "category": "Testículo I",
      "label": "Quiste de epidídimo",
      "type": "checkbox",
      "replacesKey": "test_i",
      "textActive": "TESTICULO IZQUIERDO: Testículo normal. Imagen quística anecoica de {les_i} mm en cabeza del epidídimo.",
      "conclusionText": "QUISTE EPIDIDIMARIO IZQUIERDO DE {les_i} MM."
    },
    {
      "id": "microlit_i",
      "category": "Testículo I",
      "label": "Microlitiasis",
      "type": "checkbox",
      "replacesKey": "test_i",
      "textActive": "TESTICULO IZQUIERDO: Múltiples focos hiperecogénicos puntiformes sin sombra acústica (cielo estrellado).",
      "conclusionText": "MICROLITIASIS TESTICULAR IZQUIERDO. SE SUGIERE SEGUIMIENTO."
    },
    {
      "id": "torsion_i",
      "category": "Testículo I",
      "label": "Sospecha de torsión",
      "type": "checkbox",
      "replacesKey": "test_i",
      "textActive": "TESTICULO IZQUIERDO: Aumentado de tamaño, heterogéneo, con ausencia de flujo al Doppler color. Cordón espermático en espiral.",
      "conclusionText": "SOSPECHA DE TORSION TESTICULAR IZQUIERDO. URGENCIA QUIRURGICA."
    },
    {
      "id": "vcele_i",
      "category": "Escroto I",
      "label": "Varicocele",
      "type": "checkbox",
      "replacesKey": "test_i",
      "textActive": "TESTICULO IZQUIERDO: Plexo pampiniforme dilatado de {var_i} mm con reflujo en Valsalva.",
      "conclusionText": "VARICOCELE IZQUIERDO ({var_i} MM)."
    },
    {
      "id": "hernia",
      "category": "Escroto",
      "label": "Hernia inguinoescrotal",
      "type": "checkbox",
      "replacesKey": "escroto",
      "textActive": "ESCROTO: Contenido de asas intestinales/epiplón en el escroto, con peristaltismo.",
      "conclusionText": "HERNIA INGUINOESCROTAL."
    },
    {
      "id": "hematocele",
      "category": "Escroto",
      "label": "Hematocele",
      "type": "checkbox",
      "replacesKey": "escroto",
      "textActive": "ESCROTO: Colección heterogénea con septos y engrosamiento de la pared escrotal.",
      "conclusionText": "HEMATOCELE."
    },
    {
      "id": "cmp_07_2",
      "category": "Compendio · Testicular",
      "label": "Hidrocele cronficado",
      "type": "checkbox",
      "replacesKey": "cmp_07_2",
      "textActive": "HIDROCELE CRONFICADO: CON PRESENCIA DE LÍQUIDO COMPLEJO CRONIFICADO CON GRUMOS Y SEPTOS EN SU INTERIOR.",
      "conclusionText": "HIDROCELE CRONFICADO."
    },
    {
      "id": "cmp_07_5",
      "category": "Compendio · Testicular",
      "label": "Varicocele bilateral grado i",
      "type": "checkbox",
      "replacesKey": "cmp_07_5",
      "textActive": "SE REALIZA RASTREO EN LA PORCIÓN SUPERO LATERAL DE AMBOS TESTÍCULOS, DONDE SE ENCUENTRA EL PLEXO PAMPINIFORME, ENCONTRÁNDOSE LEVE DILATACIÓN, CORRESPONDIENTE A VARICOCELE GRADO I BILATERAL, AL MOMENTO DEL ESTUDIO.",
      "conclusionText": "VARICOCELE BILATERAL GRADO I."
    },
    {
      "id": "cmp_13_23",
      "category": "Compendio · Otros",
      "label": "Orquitis",
      "type": "checkbox",
      "replacesKey": "cmp_13_23",
      "textActive": "ORQUITIS: AUMENTADO DE TAMAÑO CON AUMENTO DE SU ECOGENICIDAD, HIPOECOICO, DE BORDES REGULARES, NO LESIONES SÓLIDAS O QUÍSTICAS EN SU INTERIOR.",
      "conclusionText": "ORQUITIS."
    },
    {
      "id": "cmp_13_39",
      "category": "Compendio · Otros",
      "label": "Piocele",
      "type": "checkbox",
      "replacesKey": "cmp_13_39",
      "textActive": "PIOCELE: AUMENTADO DE TAMAÑO CON AUMENTO DE SU ECOGENICIDAD, HIPOECOICO, PARÉNQUIMA HETEROGÉNEO, DIFUSO, DE BORDES REGULARES, SIN IMÁGENES SÓLIDAS O QUÍSTICAS EN SU INTERIOR, PRESENCIA DE LÍQUIDO COMPLEJO MULTITABICADO.",
      "conclusionText": "PIOCELE."
    }
  ],
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "lesiones": [
    {
      "id": "td",
      "label": "Lesiones testículo derecho",
      "seccion": "test_d",
      "pref": "TESTÍCULO DERECHO",
      "sust": "LESIONES",
      "plural": "LESIONES EN TESTÍCULO DERECHO",
      "tipos": [
        "Quiste",
        "Nódulo sólido hipoecoico",
        "Microlitiasis (focos)",
        "Quiste de epidídimo",
        "Espermatocele",
        "Calcificación"
      ],
      "ubic": "Ubicación",
      "base": "De forma, tamaño ({td} mm) y ecoestructura homogénea normales, con flujo Doppler conservado. Epidídimo normal.",
      "fam": "testis",
      "famPlural": "LESIONES TESTICULARES",
      "kinds": []
    },
    {
      "id": "ti",
      "label": "Lesiones testículo izquierdo",
      "seccion": "test_i",
      "pref": "TESTÍCULO IZQUIERDO",
      "sust": "LESIONES",
      "plural": "LESIONES EN TESTÍCULO IZQUIERDO",
      "tipos": [
        "Quiste",
        "Nódulo sólido hipoecoico",
        "Microlitiasis (focos)",
        "Quiste de epidídimo",
        "Espermatocele",
        "Calcificación"
      ],
      "ubic": "Ubicación",
      "base": "De forma, tamaño ({ti} mm) y ecoestructura homogénea normales, con flujo Doppler conservado. Epidídimo normal.",
      "fam": "testis",
      "famPlural": "LESIONES TESTICULARES",
      "kinds": []
    }
  ]
});
