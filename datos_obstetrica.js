/* Estudio: Obstétrica. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "obstetrica",
  "title": "Obstétrica",
  "icon": "fa-solid fa-baby",
  "normalSections": {
    "header": "SONOGRAFIA OBSTETRICA DEL PRIMER TRIMESTRE",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR CONVEXO, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, IDENTIFICÁNDOSE:",
    "gestacion": "GESTACION: Saco gestacional intrauterino, regular, con embrión único vivo, con actividad cardíaca de {fcf} lpm.",
    "cervix": "",
    "producto": "",
    "presentacion": "",
    "movimientos": "",
    "cardiaca": "",
    "liquido": "",
    "placenta": "",
    "cordon": "",
    "biometria": "BIOMETRIA: Longitud cráneo-nalga (LCN) de {lcn} mm, correspondiente a una edad gestacional de {eg}.",
    "anexos": "ANEXOS: Ovarios sin masas. Cuerpo lúteo en ovario {ovario_cl}. Sin líquido libre en fondo de saco.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nEMBARAZO ÚNICO, INTRAUTERINO, DE {eg} DE GESTACIÓN /US.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "eg",
      "label": "Edad gestacional (ej. 24 SEMANAS 3 DÍAS)",
      "default": ""
    },
    {
      "id": "lcn",
      "label": "LCN (mm)",
      "default": ""
    },
    {
      "id": "fcf",
      "label": "FCF (lpm)",
      "default": ""
    },
    {
      "id": "pres",
      "label": "Presentación",
      "default": ""
    },
    {
      "id": "plac",
      "label": "Placenta",
      "default": ""
    },
    {
      "id": "ovario_cl",
      "label": "Cuerpo lúteo",
      "default": ""
    },
    {
      "id": "tn",
      "label": "TN (mm)",
      "default": ""
    },
    {
      "id": "dbp",
      "label": "BPD (cm)",
      "default": ""
    },
    {
      "id": "cc",
      "label": "HC (cm)",
      "default": ""
    },
    {
      "id": "ca",
      "label": "AC (cm)",
      "default": ""
    },
    {
      "id": "lf",
      "label": "FL (cm)",
      "default": ""
    },
    {
      "id": "lb",
      "label": "Peso (libras)",
      "default": ""
    },
    {
      "id": "oz",
      "label": "Peso (onzas)",
      "default": ""
    },
    {
      "id": "ila",
      "label": "AFI (cm)",
      "default": ""
    },
    {
      "id": "cervix",
      "label": "Cérvix (cm)",
      "default": ""
    }
  ],
  "findings": [
    {
      "id": "trimestre",
      "category": "Trimestre",
      "label": "Trimestre del estudio",
      "type": "select",
      "options": [
        "1er Trimestre",
        "2do Trimestre",
        "3er Trimestre"
      ],
      "sectionSets": {
        "2do Trimestre": {
          "header": "SONOGRAFÍA OBSTÉTRICA",
          "gestacion": "ÚTERO GRÁVIDO CON PRODUCTO DE GESTACIÓN EN SU INTERIOR.",
          "cervix": "CÉRVIX CERRADO QUE MIDE {cervix} CM.",
          "producto": "NO. DE PRODUCTO: 1.",
          "presentacion": "PRESENTACIÓN: {pres}.",
          "movimientos": "MOVIMIENTOS FETALES: ADECUADOS.",
          "cardiaca": "ACTIVIDAD CARDIACA: ADECUADA (FHR {fcf} BPM).",
          "liquido": "VOLUMEN DE LÍQUIDO AMNIÓTICO: ADECUADO.",
          "placenta": "PLACENTA: {plac}, GRADO I DE MADURACIÓN SEGÚN CLASIFICACIÓN DE GRANNUM.",
          "cordon": "CORDÓN UMBILICAL LIBRE, DE 3 ELEMENTOS.",
          "biometria": "BIOMETRÍA FETAL:\nBPD {dbp} CM.\nHC {cc} CM.\nAC {ca} CM.\nFL {lf} CM.\nPESO APROXIMADO: {lb} LIBRAS {oz} OZ.",
          "anexos": ""
        },
        "3er Trimestre": {
          "header": "SONOGRAFÍA OBSTÉTRICA",
          "gestacion": "ÚTERO GRÁVIDO CON PRODUCTO DE GESTACIÓN EN SU INTERIOR.",
          "cervix": "CÉRVIX CERRADO QUE MIDE {cervix} CM.",
          "producto": "NO. DE PRODUCTO: 1.",
          "presentacion": "PRESENTACIÓN: {pres}.",
          "movimientos": "MOVIMIENTOS FETALES: ADECUADOS.",
          "cardiaca": "ACTIVIDAD CARDIACA: ADECUADA (FHR {fcf} BPM).",
          "liquido": "VOLUMEN DE LÍQUIDO AMNIÓTICO: NORMAL (AFI {ila} CM).",
          "placenta": "PLACENTA: {plac}, GRADO II DE MADURACIÓN SEGÚN CLASIFICACIÓN DE GRANNUM.",
          "cordon": "CORDÓN UMBILICAL LIBRE, DE 3 ELEMENTOS.",
          "biometria": "BIOMETRÍA FETAL:\nBPD {dbp} CM.\nHC {cc} CM.\nAC {ca} CM.\nFL {lf} CM.\nPESO APROXIMADO: {lb} LIBRAS {oz} OZ.",
          "anexos": ""
        }
      },
      "conclusionMap": {
        "2do Trimestre": "EMBARAZO ÚNICO, INTRAUTERINO, DE {eg} DE GESTACIÓN /US.",
        "3er Trimestre": "EMBARAZO ÚNICO, INTRAUTERINO, DE {eg} DE GESTACIÓN /US."
      }
    },
    {
      "id": "anembrio",
      "category": "Hallazgos 1er trim.",
      "label": "Embarazo anembrionado",
      "type": "checkbox",
      "replacesKey": "gestacion",
      "textActive": "GESTACION: Saco gestacional intrauterino sin embrión ni vesícula vitelina, con diámetro medio de {lcn} mm.",
      "conclusionText": "EMBARAZO ANEMBRIONADO."
    },
    {
      "id": "hematoma",
      "category": "Hallazgos 1er trim.",
      "label": "Hematoma subcoriónico",
      "type": "checkbox",
      "replacesKey": "gestacion",
      "textActive": "GESTACION: Embrión vivo con actividad cardíaca de {fcf} lpm. Colección hipoecoica subcoriónica adyacente al saco.",
      "conclusionText": "HEMATOMA SUBCORIONICO. AMENAZA DE ABORTO."
    },
    {
      "id": "aborto",
      "category": "Hallazgos 1er trim.",
      "label": "Aborto retenido / incompleto",
      "type": "checkbox",
      "replacesKey": "gestacion",
      "textActive": "GESTACION: Embrión sin actividad cardíaca o restos ovulares heterogéneos en cavidad uterina.",
      "conclusionText": "ABORTO RETENIDO/INCOMPLETO."
    },
    {
      "id": "ectopico",
      "category": "Hallazgos 1er trim.",
      "label": "Sospecha de embarazo ectópico",
      "type": "checkbox",
      "replacesKey": "gestacion",
      "textActive": "GESTACION: No se identifica saco gestacional intrauterino. Masa anexial con anillo hiperecogénico y líquido libre en fondo de saco.",
      "conclusionText": "EMBARAZO DE UBICACION DESCONOCIDA. SOSPECHA DE ECTOPICO. URGENTE."
    },
    {
      "id": "oligo",
      "category": "Líquido",
      "label": "Oligoamnios",
      "type": "checkbox",
      "replacesKey": "liquido",
      "textActive": "VOLUMEN DE LÍQUIDO AMNIÓTICO: DISMINUIDO (AFI {ila} CM).",
      "conclusionText": "OLIGOAMNIOS."
    },
    {
      "id": "poli",
      "category": "Líquido",
      "label": "Polihidramnios",
      "type": "checkbox",
      "replacesKey": "liquido",
      "textActive": "VOLUMEN DE LÍQUIDO AMNIÓTICO: AUMENTADO (AFI {ila} CM).",
      "conclusionText": "POLIHIDRAMNIOS."
    },
    {
      "id": "previa",
      "category": "Placenta",
      "label": "Placenta previa",
      "type": "checkbox",
      "replacesKey": "placenta",
      "textActive": "PLACENTA: Inserta en el segmento inferior cubriendo el orificio cervical interno.",
      "conclusionText": "PLACENTA PREVIA."
    },
    {
      "id": "baja",
      "category": "Placenta",
      "label": "Placenta de inserción baja",
      "type": "checkbox",
      "replacesKey": "placenta",
      "textActive": "PLACENTA: De inserción baja, a menos de 20 mm del orificio cervical interno sin cubrirlo.",
      "conclusionText": "PLACENTA DE INSERCION BAJA."
    },
    {
      "id": "podalica",
      "category": "Presentación",
      "label": "Presentación podálica",
      "type": "checkbox",
      "replacesKey": "presentacion",
      "textActive": "PRESENTACIÓN: PODÁLICO.",
      "conclusionText": "PRESENTACION PODALICA."
    },
    {
      "id": "transversa",
      "category": "Presentación",
      "label": "Situación transversa",
      "type": "checkbox",
      "replacesKey": "presentacion",
      "textActive": "PRESENTACIÓN: TRANSVERSO.",
      "conclusionText": "SITUACION FETAL TRANSVERSA."
    },
    {
      "id": "cir",
      "category": "Biometría",
      "label": "Restricción de crecimiento",
      "type": "checkbox",
      "replacesKey": "biometria",
      "textActive": "BIOMETRÍA FETAL:\nBPD {dbp} CM.\nHC {cc} CM.\nAC {ca} CM.\nFL {lf} CM.\nPESO APROXIMADO: {lb} LIBRAS {oz} OZ.\nBIOMETRÍA POR DEBAJO DEL PERCENTIL 10.",
      "conclusionText": "FETO CON CRECIMIENTO POR DEBAJO DEL PERCENTIL 10. SE SUGIERE DOPPLER."
    },
    {
      "id": "macro",
      "category": "Biometría",
      "label": "Macrosomía fetal",
      "type": "checkbox",
      "replacesKey": "biometria",
      "textActive": "BIOMETRÍA FETAL:\nBPD {dbp} CM.\nHC {cc} CM.\nAC {ca} CM.\nFL {lf} CM.\nPESO APROXIMADO: {lb} LIBRAS {oz} OZ.\nBIOMETRÍA POR ENCIMA DEL PERCENTIL 90.",
      "conclusionText": "FETO GRANDE PARA LA EDAD GESTACIONAL."
    },
    {
      "id": "cervix_c",
      "category": "Cérvix",
      "label": "Cérvix corto",
      "type": "checkbox",
      "replacesKey": "cervix",
      "textActive": "CÉRVIX ACORTADO QUE MIDE {cervix} CM.",
      "conclusionText": "CERVIX CORTO. RIESGO DE PARTO PRETERMINO."
    },
    {
      "id": "circular",
      "category": "Cordón",
      "label": "Circular de cordón",
      "type": "checkbox",
      "replacesKey": "cordon",
      "textActive": "CORDÓN UMBILICAL: CIRCULAR AL CUELLO FETAL.",
      "conclusionText": "CIRCULAR DE CORDON AL CUELLO."
    },
    {
      "id": "oumbilical",
      "category": "Cordón",
      "label": "Arteria umbilical única",
      "type": "checkbox",
      "replacesKey": "cordon",
      "textActive": "CORDÓN UMBILICAL DE 2 ELEMENTOS (ARTERIA UMBILICAL ÚNICA).",
      "conclusionText": "ARTERIA UMBILICAL UNICA."
    },
    {
      "id": "oBito",
      "category": "Hallazgos",
      "label": "Óbito fetal",
      "type": "checkbox",
      "replacesKey": "cardiaca",
      "textActive": "MOVIMIENTOS FETALES Y ACTIVIDAD CARDIACA: AUSENTES.",
      "conclusionText": "OBITO FETAL."
    },
    {
      "id": "tn_aum",
      "category": "Hallazgos 1er trim.",
      "label": "Translucencia nucal aumentada",
      "type": "checkbox",
      "replacesKey": "biometria",
      "textActive": "BIOMETRÍA: LCN DE {lcn} MM, EG {eg}. TRANSLUCENCIA NUCAL DE {tn} MM, AUMENTADA.",
      "conclusionText": "TRANSLUCENCIA NUCAL AUMENTADA ({tn} MM). SE SUGIERE ASESORIA GENETICA."
    },
    {
      "id": "mola",
      "category": "Hallazgos 1er trim.",
      "label": "Sospecha de mola hidatidiforme",
      "type": "checkbox",
      "replacesKey": "gestacion",
      "textActive": "GESTACION: Cavidad uterina ocupada por masa ecogénica con múltiples espacios quísticos (aspecto en panal), sin embrión.",
      "conclusionText": "IMAGEN COMPATIBLE CON EMBARAZO MOLAR. CORRELACIONAR CON BETA-HCG."
    },
    {
      "id": "desprend",
      "category": "Placenta",
      "label": "Desprendimiento placentario",
      "type": "checkbox",
      "replacesKey": "placenta",
      "textActive": "PLACENTA: Colección retroplacentaria hipoecoica/heterogénea que separa la placenta de la pared uterina.",
      "conclusionText": "SIGNOS DE DESPRENDIMIENTO PLACENTARIO. URGENTE."
    },
    {
      "id": "acreta",
      "category": "Placenta",
      "label": "Sospecha de acretismo",
      "type": "checkbox",
      "replacesKey": "placenta",
      "textActive": "PLACENTA: Pérdida de la zona hipoecoica retroplacentaria con lagunas vasculares.",
      "conclusionText": "SOSPECHA DE ACRETISMO PLACENTARIO. SE SUGIERE RM."
    }
  ],
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "lineaNormal": "BIENESTAR FETAL CONSERVADO AL MOMENTO DEL ESTUDIO."
});
