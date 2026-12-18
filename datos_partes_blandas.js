/* Estudio: Partes Blandas. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "partes_blandas",
  "title": "Partes Blandas",
  "icon": "fa-solid fa-notes-medical",
  "normalSections": {
    "header": "SONOGRAFIA DE PARTES BLANDAS ({reg})",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR LINEAL DE ALTA FRECUENCIA, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, IDENTIFICÁNDOSE.",
    "region": "REGION EXPLORADA ({reg}): Piel y tejido celular subcutáneo de ecogenicidad conservada, sin colecciones, masas ni cuerpos extraños. Planos musculares sin alteraciones.",
    "ganglios": "GANGLIOS: Sin adenopatías de aspecto patológico.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nESTUDIO DE PARTES BLANDAS SIN ALTERACIONES ECOGRAFICAS.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "reg",
      "label": "Región",
      "default": "región indicada"
    },
    {
      "id": "les_mm",
      "label": "Lesión (mm)",
      "default": "20"
    },
    {
      "id": "prof_mm",
      "label": "Profundidad (mm)",
      "default": "8"
    },
    {
      "id": "ganglio_mm",
      "label": "Ganglio (mm)",
      "default": "15"
    },
    {
      "id": "med",
      "label": "Medida de la lesión (cm)",
      "default": ""
    }
  ],
  "findings": [
    {
      "id": "lipoma",
      "category": "Lesiones",
      "label": "Lipoma",
      "type": "checkbox",
      "replacesKey": "region",
      "textActive": "REGION EXPLORADA ({reg}): Nódulo subcutáneo ovalado, isoecoico, bien delimitado, de {les_mm} mm.",
      "conclusionText": "LIPOMA DE {les_mm} MM EN {reg}."
    },
    {
      "id": "epidermoide",
      "category": "Lesiones",
      "label": "Quiste epidermoide / sebáceo",
      "type": "checkbox",
      "replacesKey": "region",
      "textActive": "REGION EXPLORADA ({reg}): Lesión ovalada hipoecoica en la dermis/hipodermis de {les_mm} mm, con punto central y refuerzo posterior.",
      "conclusionText": "QUISTE EPIDERMOIDE DE {les_mm} MM EN {reg}."
    },
    {
      "id": "absceso",
      "category": "Lesiones",
      "label": "Colección / absceso",
      "type": "checkbox",
      "replacesKey": "region",
      "textActive": "REGION EXPLORADA ({reg}): Colección hipoecoica heterogénea de {les_mm} mm, con edema perilesional e hipervascularización periférica.",
      "conclusionText": "COLECCION COMPATIBLE CON ABSCESO DE {les_mm} MM EN {reg}."
    },
    {
      "id": "hematoma",
      "category": "Lesiones",
      "label": "Hematoma",
      "type": "checkbox",
      "replacesKey": "region",
      "textActive": "REGION EXPLORADA ({reg}): Colección de {les_mm} mm de ecogenicidad variable, sin flujo interno.",
      "conclusionText": "HEMATOMA DE {les_mm} MM EN {reg}."
    },
    {
      "id": "ganglion",
      "category": "Lesiones",
      "label": "Ganglión",
      "type": "checkbox",
      "replacesKey": "region",
      "textActive": "REGION EXPLORADA ({reg}): Imagen quística anecoica multilobulada de {les_mm} mm, próxima a vaina tendinosa o articulación.",
      "conclusionText": "GANGLION DE {les_mm} MM EN {reg}."
    },
    {
      "id": "hernia_p",
      "category": "Lesiones",
      "label": "Hernia de pared",
      "type": "checkbox",
      "replacesKey": "region",
      "textActive": "REGION EXPLORADA ({reg}): Defecto de la pared de {les_mm} mm con protrusión de contenido graso/intestinal que aumenta con Valsalva.",
      "conclusionText": "HERNIA DE PARED EN {reg} (DEFECTO DE {les_mm} MM)."
    },
    {
      "id": "celulitis",
      "category": "Lesiones",
      "label": "Celulitis / edema subcutáneo",
      "type": "checkbox",
      "replacesKey": "region",
      "textActive": "REGION EXPLORADA ({reg}): Engrosamiento e hiperecogenicidad del tejido subcutáneo con líneas anecoicas (patrón en empedrado), sin colección.",
      "conclusionText": "CELULITIS/EDEMA SUBCUTANEO EN {reg}."
    },
    {
      "id": "cuerpo_ext",
      "category": "Lesiones",
      "label": "Cuerpo extraño",
      "type": "checkbox",
      "replacesKey": "region",
      "textActive": "REGION EXPLORADA ({reg}): Imagen hiperecogénica lineal con sombra acústica a {prof_mm} mm de profundidad y halo hipoecoico.",
      "conclusionText": "CUERPO EXTRAÑO A {prof_mm} MM DE PROFUNDIDAD EN {reg}."
    },
    {
      "id": "nodulo_s",
      "category": "Lesiones",
      "label": "Nódulo sólido",
      "type": "checkbox",
      "replacesKey": "region",
      "textActive": "REGION EXPLORADA ({reg}): Nódulo sólido hipoecoico de {les_mm} mm con vascularización interna.",
      "conclusionText": "NODULO SOLIDO DE {les_mm} MM EN {reg}. SE SUGIERE CORRELACION/BIOPSIA."
    },
    {
      "id": "adenop",
      "category": "Ganglios",
      "label": "Adenopatías",
      "type": "checkbox",
      "replacesKey": "ganglios",
      "textActive": "GANGLIOS: Ganglios de {ganglio_mm} mm con engrosamiento cortical y pérdida parcial del hilio.",
      "conclusionText": "ADENOPATIAS DE HASTA {ganglio_mm} MM."
    },
    {
      "id": "hernia_umb",
      "category": "Lesiones",
      "label": "Hernia umbilical",
      "type": "checkbox",
      "replacesKey": "region",
      "textActive": "REGION EXPLORADA ({reg}): Defecto de la pared abdominal a nivel umbilical de {les_mm} mm con protrusión de contenido graso/intestinal.",
      "conclusionText": "HERNIA UMBILICAL (DEFECTO DE {les_mm} MM)."
    },
    {
      "id": "cmp_10_2",
      "category": "Compendio · Partes blandas",
      "label": "Verruga vulgar",
      "type": "checkbox",
      "replacesKey": "cmp_10_2",
      "textActive": "SE VISUALIZA EN LA REGIÓN SUBCUTÁNEA DEL MUSLO DERECHO, SE IDENTIFICA UNA IMAGEN FOCAL DE ASPECTO EXOFÍTICO, DE FORMA OVALADA, CON SUPERFICIE IRREGULAR Y MÁRGENES BIEN DEFINIDOS, QUE MIDE {med} CM.",
      "conclusionText": "VERRUGA VULGAR."
    },
    {
      "id": "cmp_10_4",
      "category": "Compendio · Partes blandas",
      "label": "Quiste oleoso",
      "type": "checkbox",
      "replacesKey": "cmp_10_4",
      "textActive": "SE VISUALIZA UNA IMAGEN ANECOICA, CON CENTRO HIPERECOGÉNICO, REDONDEADA, DE BORDES REGULARES, AVASCULAR, QUE MIDE {med} CM.",
      "conclusionText": "QUISTE OLEOSO."
    },
    {
      "id": "cmp_10_6",
      "category": "Compendio · Partes blandas",
      "label": "Quiste sebáceo",
      "type": "checkbox",
      "replacesKey": "cmp_10_6",
      "textActive": "PRESENTANDO UNA IMAGEN ISOECOGÉNICA Y/O ECOMIXTA, REDONDEADA, DE BORDES REGULARES, SIN VASCULARIDAD AL DOPPLER, QUE MIDE {med} CM.",
      "conclusionText": "QUISTE SEBÁCEO."
    },
    {
      "id": "cmp_10_8",
      "category": "Compendio · Partes blandas",
      "label": "Quiste epidermoide",
      "type": "checkbox",
      "replacesKey": "cmp_10_8",
      "textActive": "SE VISUALIZA UNA IMAGEN HIPOECOGÉNICO, CON CENTRO HIPERECOGÉNICO, DE BORDES REGULARES GRUESOS, SIN VASCULARIDAD CENTRAL Y PERIFERICA, INDOLORA A LA PALPACIÓN.",
      "conclusionText": "QUISTE EPIDERMOIDE."
    },
    {
      "id": "cmp_10_9",
      "category": "Compendio · Partes blandas",
      "label": "Quiste de inclusión epidérmica",
      "type": "checkbox",
      "replacesKey": "cmp_10_9",
      "textActive": "SE VISUALIZA HIPOECOICA HETEROGÉNEO, CON SUTILES CAPAS Y AUSENCIA DE VASCULARIDAD.",
      "conclusionText": "QUISTE DE INCLUSIÓN EPIDÉRMICA."
    },
    {
      "id": "cmp_10_10",
      "category": "Compendio · Partes blandas",
      "label": "Quiste sinovial",
      "type": "checkbox",
      "replacesKey": "cmp_10_10",
      "textActive": "A NIVEL DE PARTES BLANDAS, EN REGIÓN PALMAR DE LA MUECA DERECHA, SE EVIDENCIA UNA IMAGEN ANECOICA, OVALADA, SIN RESPUESTA AL DOPPLER, QUE MIDE {med} CM, AL MOMENTO DEL EXAMEN.",
      "conclusionText": "QUISTE SINOVIAL."
    },
    {
      "id": "cmp_10_12",
      "category": "Compendio · Partes blandas",
      "label": "Seroma",
      "type": "checkbox",
      "replacesKey": "cmp_10_12",
      "textActive": "SE OBSERVA COLECCIÓN COMPLEJA DE LÍQUIDO, EN TERCIO MEDIO DE CICATRIZ QUIRÚRGICA, QUE MIDE {med} CM.",
      "conclusionText": "SEROMA."
    },
    {
      "id": "cmp_10_19",
      "category": "Compendio · Partes blandas",
      "label": "Tofo gotoso",
      "type": "checkbox",
      "replacesKey": "cmp_10_19",
      "textActive": "A NIVEL DE PARTES BLANDAS DE LA CARA POSTERIOR DEL ANTEBRAZO IZQUIERDO, SE VALORA UNA IMAGEN HIPERECOGÉNICA, CON BORDES HIPOECOICO, REDONDEADA, EN FORMA DE CRISTALES, QUE EMITE CONO DE SOMBRA POSTERIOR, SIN VASCULARIDAD CENTRAL Y PERIFERICA AL DOPPLER, QUE MIDE {med} CM.",
      "conclusionText": "TOFO GOTOSO."
    },
    {
      "id": "cmp_10_20",
      "category": "Compendio · Partes blandas",
      "label": "Edema",
      "type": "checkbox",
      "replacesKey": "cmp_10_20",
      "textActive": "SE OBSERVA AUMENTO DE GROSOR E HIPERECOGENICIDAD, A NIVEL DE PARTES BLANDAS DEL ANTEBRAZO DERECHO.",
      "conclusionText": "EDEMA."
    },
    {
      "id": "cmp_10_21",
      "category": "Compendio · Partes blandas",
      "label": "Edema de aspecto marmóreo",
      "type": "checkbox",
      "replacesKey": "cmp_10_21",
      "textActive": "SE OBSERVA AUMENTO DE GROSOR E HIPERECOGENICIDAD Y CON ASPECTO DE MARMOL, A NIVEL DE PARTES BLANDAS DE AMBOS PIES.",
      "conclusionText": "EDEMA DE ASPECTO MARMÓREO."
    },
    {
      "id": "cmp_10_22",
      "category": "Compendio · Partes blandas",
      "label": "Estudio normal de pared abdominal",
      "type": "checkbox",
      "replacesKey": "cmp_10_22",
      "textActive": "SE VALORA PIEL, TEJIDO CELULAR SUBCUTANEO Y PLANOS MUSCULARES DE LA PARED ABDOMINAL ANTERIOR, LOS CUALES SE OBSERVAN SIN ALTERACIONES AL MOMENTO DEL ESTUDIO, TANTO EN REPOSO COMO AL REALIZAR LAS MANIOBRAS DE VALSALVA Y BIPEDESTACIÓN.",
      "conclusionText": "ESTUDIO NORMAL DE PARED ABDOMINAL."
    },
    {
      "id": "cmp_10_25",
      "category": "Compendio · Partes blandas",
      "label": "Fascitis plantar",
      "type": "checkbox",
      "replacesKey": "cmp_10_25",
      "textActive": "A NIVEL DE PARTES BLANDAS DEL PIE IZQUIERDO, HETEROGÉNEO, SE OBSERVA UN AUMENTO DE GROSOR EN LA FASCIA PLANTAR.",
      "conclusionText": "FASCITIS PLANTAR."
    },
    {
      "id": "cmp_10_26",
      "category": "Compendio · Partes blandas",
      "label": "Neuroma de Morton bilateral",
      "type": "checkbox",
      "replacesKey": "cmp_10_26",
      "textActive": "A NIVEL DE PARTES BLANDAS DE REGIÓN PLANTAR DE AMBOS PIES, SE OBSERVA ENGROSAMIENTO FOCAL DE LA RAMA NERVIOSA DE DICHA AREA, QUE MIDEN {med} CM.",
      "conclusionText": "NEUROMA DE MORTON BILATERAL."
    },
    {
      "id": "cmp_10_27",
      "category": "Compendio · Partes blandas",
      "label": "Epicondilitis codo",
      "type": "checkbox",
      "replacesKey": "cmp_10_27",
      "textActive": "A NIVEL DE PARTES BLANDAS DE CODO IZQUIERDO, SE VISUALIZA TENDÓN EXTENSOR COMÚN HIPOECOGÉNICO, ENGROSADO CON DISMINUCIÓN DE SU PATRÓN FIBRILAR.",
      "conclusionText": "EPICONDILITIS CODO."
    },
    {
      "id": "cmp_10_28",
      "category": "Compendio · Partes blandas",
      "label": "Ganglion articular",
      "type": "checkbox",
      "replacesKey": "cmp_10_28",
      "textActive": "SE VISUALIZA UNA IMAGEN ANECOICA, CON COMUNICACIÓN CON LA ARTICULACIÓN ADYACENTE, REDONDEADA, DE BORDES REGULARES, QUE MIDE {med} CM.",
      "conclusionText": "GANGLION ARTICULAR."
    },
    {
      "id": "cmp_10_30",
      "category": "Compendio · Partes blandas",
      "label": "Heloma",
      "type": "checkbox",
      "replacesKey": "cmp_10_30",
      "textActive": "A NIVEL DE PARTES BLANDAS DE PIE IZQUIERDO, SE OBSERVA UNA IMAGEN HIPOECOICA, REDONDEADA, DE BORDES REGULARES.",
      "conclusionText": "HELOMA."
    },
    {
      "id": "cmp_10_32",
      "category": "Compendio · Partes blandas",
      "label": "Almohadilla",
      "type": "checkbox",
      "replacesKey": "cmp_10_32",
      "textActive": "SE VISUALIZA PRESENCIA DE TEJIDO GRASO.",
      "conclusionText": "ALMOHADILLA."
    },
    {
      "id": "cmp_10_34",
      "category": "Compendio · Partes blandas",
      "label": "Bursitis trocanteriana cadera izquierda",
      "type": "checkbox",
      "replacesKey": "cmp_10_34",
      "textActive": "A NIVEL DE PARTES BLANDAS DE CADERA IZQUIERDA, SE OBSERVA PRESENCIA DE LÍQUIDO LIBRE EN LA BURSA TROCANTERIANA.",
      "conclusionText": "BURSITIS TROCANTERIANA CADERA IZQUIERDA."
    },
    {
      "id": "cmp_10_35",
      "category": "Compendio · Partes blandas",
      "label": "Colección liquida en compartimiento lateral superior y medial del muslo derecho",
      "type": "checkbox",
      "replacesKey": "cmp_10_35",
      "textActive": "A NIVEL DE PARTES BLANDAS DEL COMPARTIMIENTO LATERAL, SUPERIOR Y MEDIAL DEL MUSLO DERECHO, SE VISUALIZA PRESENCIA DE LÍQUIDO EN SU INTERIOR. *P.B.",
      "conclusionText": "COLECCIÓN LIQUIDA EN COMPARTIMIENTO LATERAL SUPERIOR Y MEDIAL DEL MUSLO DERECHO."
    },
    {
      "id": "cmp_12_9",
      "category": "Compendio · Otros",
      "label": "Absceso cronificado",
      "type": "checkbox",
      "replacesKey": "cmp_12_9",
      "textActive": "ABSCESO CRONIFICADO: UNA IMAGEN HIPOECOICA, REDONDEADA, CON ECOS INTERNOS FLOTANTES, CON VASCULARIDAD AL DOPPLER, CIRCUNSCRITOS, DE BORDES REGULARES E GRUESOS, QUE MIDE {med} CM.",
      "conclusionText": "ABSCESO CRONIFICADO."
    },
    {
      "id": "cmp_13_24",
      "category": "Compendio · Otros",
      "label": "Inflamación",
      "type": "checkbox",
      "replacesKey": "cmp_13_24",
      "textActive": "OBSERVÁNDOSE AUMENTO FOCAL DE LA ECOGENICIDAD DEL TEJIDO BLANDO.",
      "conclusionText": "INFLAMACIÓN."
    },
    {
      "id": "cmp_13_25",
      "category": "Compendio · Otros",
      "label": "Excrecencia ósea",
      "type": "checkbox",
      "replacesKey": "cmp_13_25",
      "textActive": "SE OBSERVA PROTUBERANCIA EN LA CORTICAL ÓSEA DE LA FALANGE DISTAL DEL 2DO DEDO A NIVEL MEDIAL Y LATERAL.",
      "conclusionText": "EXCRECENCIA ÓSEA."
    },
    {
      "id": "cmp_13_31",
      "category": "Compendio · Otros",
      "label": "Sialosis",
      "type": "checkbox",
      "replacesKey": "cmp_13_31",
      "textActive": "SE VISUALIZA AUMENTO DE LAS GLÁNDULAS SALIVALES.",
      "conclusionText": "SIALOSIS."
    },
    {
      "id": "rep_quiste_glomico",
      "category": "Compendio · Partes blandas",
      "label": "Quiste glómico",
      "type": "checkbox",
      "replacesKey": "rep_quiste_glomico",
      "textActive": "SE VISUALIZA UNA IMAGEN ECOGÉNICA, CON CENTRO ANECOICO, REDONDEADA, SIN VASCULARIDAD CENTRAL NI PERIFÉRICA AL DOPPLER COLOR, QUE EMITE DISCRETO REFUERZO ACÚSTICO POSTERIOR, QUE MIDE {med} CM.",
      "conclusionText": "QUISTE GLÓMICO."
    },
    {
      "id": "rep_acne_quistico",
      "category": "Compendio · Partes blandas",
      "label": "Acné quístico (mejilla derecha)",
      "type": "checkbox",
      "replacesKey": "rep_acne_quistico",
      "textActive": "A NIVEL DE PARTES BLANDAS DE LA MEJILLA DERECHA SE VISUALIZA IMAGEN OVALADA, ALARGADA, DE BORDES REGULARES, SIN VASCULARIDAD CENTRAL NI PERIFÉRICA, QUE MIDE {med} CM.",
      "conclusionText": "ACNÉ QUÍSTICO."
    },
    {
      "id": "rep_queloide",
      "category": "Compendio · Partes blandas",
      "label": "Queloide / cicatriz hipertrófica",
      "type": "checkbox",
      "replacesKey": "rep_queloide",
      "textActive": "SE VISUALIZA A NIVEL DEL TEJIDO CELULAR SUBCUTÁNEO UNA IMAGEN HIPOECOGÉNICA, ALARGADA, DE BORDES REGULARES.",
      "conclusionText": "QUELOIDE / CICATRIZ HIPERTRÓFICA."
    }
  ],
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "lesiones": [
    {
      "id": "pb",
      "label": "Lesiones de partes blandas",
      "seccion": "region",
      "pref": "REGIÓN EXPLORADA",
      "sust": "LESIONES",
      "plural": "LESIONES DE PARTES BLANDAS",
      "tipos": [
        "Lipoma",
        "Quiste epidermoide",
        "Ganglión",
        "Nódulo sólido",
        "Absceso",
        "Hematoma",
        "Cuerpo extraño"
      ],
      "ubic": "Ubicación",
      "lados": [
        "Derecho",
        "Izquierdo",
        "Línea media"
      ],
      "lat": true,
      "base": "Piel y tejido celular subcutáneo de ecogenicidad conservada. Planos musculares sin alteraciones."
    }
  ]
});
