/* Estudio: Obstétrica Gemelar. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "obstetrica_gemelar",
  "title": "Obstétrica Gemelar",
  "icon": "fa-solid fa-venus",
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "lineaNormal": "BIENESTAR FETAL CONSERVADO AL MOMENTO DEL ESTUDIO.",
  "measurements": [
    {
      "id": "eg",
      "label": "Edad gestacional (ej. 22 SEMANAS 2 DÍAS)",
      "default": ""
    },
    {
      "id": "cervix",
      "label": "Cérvix (cm)",
      "default": ""
    },
    {
      "id": "pres_a",
      "label": "Presentación feto A",
      "default": ""
    },
    {
      "id": "pres_b",
      "label": "Presentación feto B",
      "default": ""
    },
    {
      "id": "fcf_a",
      "label": "FHR feto A (bpm)",
      "default": ""
    },
    {
      "id": "fcf_b",
      "label": "FHR feto B (bpm)",
      "default": ""
    },
    {
      "id": "afi_a",
      "label": "AFI feto A (cm)",
      "default": ""
    },
    {
      "id": "afi_b",
      "label": "AFI feto B (cm)",
      "default": ""
    },
    {
      "id": "plac",
      "label": "Placenta",
      "default": ""
    },
    {
      "id": "dbp_a",
      "label": "BPD (cm) feto A",
      "default": ""
    },
    {
      "id": "cc_a",
      "label": "HC (cm) feto A",
      "default": ""
    },
    {
      "id": "ca_a",
      "label": "AC (cm) feto A",
      "default": ""
    },
    {
      "id": "lf_a",
      "label": "FL (cm) feto A",
      "default": ""
    },
    {
      "id": "lb_a",
      "label": "Peso (libras) feto A",
      "default": ""
    },
    {
      "id": "oz_a",
      "label": "Peso (onzas) feto A",
      "default": ""
    },
    {
      "id": "dbp_b",
      "label": "BPD (cm) feto B",
      "default": ""
    },
    {
      "id": "cc_b",
      "label": "HC (cm) feto B",
      "default": ""
    },
    {
      "id": "ca_b",
      "label": "AC (cm) feto B",
      "default": ""
    },
    {
      "id": "lf_b",
      "label": "FL (cm) feto B",
      "default": ""
    },
    {
      "id": "lb_b",
      "label": "Peso (libras) feto B",
      "default": ""
    },
    {
      "id": "oz_b",
      "label": "Peso (onzas) feto B",
      "default": ""
    }
  ],
  "normalSections": {
    "header": "SONOGRAFÍA OBSTÉTRICA",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR CONVEXO, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, IDENTIFICÁNDOSE:",
    "gestacion": "ÚTERO GRÁVIDO CON PRODUCTOS DE GESTACIÓN EN SU INTERIOR.",
    "cervix": "CÉRVIX CERRADO QUE MIDE APROXIMADAMENTE {cervix} CM.",
    "producto": "NO. DE PRODUCTO: 2.",
    "presentacion": "PRESENTACIÓN: (FETO A {pres_a}), (FETO B {pres_b}).",
    "movimientos": "MOVIMIENTOS FETALES: ADECUADOS.",
    "cardiaca": "ACTIVIDAD CARDIACA: ADECUADA (FHR FETO A {fcf_a} BPM), (FHR FETO B {fcf_b} BPM).",
    "liquido": "VOLUMEN DE LÍQUIDO AMNIÓTICO: NORMAL (AFI FETO A {afi_a} CM), (AFI FETO B {afi_b} CM).",
    "placenta": "PLACENTA: {plac}, GRADO I DE MADURACIÓN SEGÚN CLASIFICACIÓN DE GRANNUM.",
    "cordon": "CORDÓN UMBILICAL LIBRE, DE 3 ELEMENTOS EN AMBOS PRODUCTOS.",
    "bio_a": "BIOMETRÍA FETAL (FETO A):\nBPD {dbp_a} CM.\nHC {cc_a} CM.\nAC {ca_a} CM.\nFL {lf_a} CM.\nPESO APROXIMADO: {lb_a} LIBRAS {oz_a} OZ.",
    "bio_b": "BIOMETRÍA FETAL (FETO B):\nBPD {dbp_b} CM.\nHC {cc_b} CM.\nAC {ca_b} CM.\nFL {lf_b} CM.\nPESO APROXIMADO: {lb_b} LIBRAS {oz_b} OZ.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nEMBARAZO GEMELAR DE {eg} DE GESTACIÓN /US.\nBIENESTAR FETAL CONSERVADO AL MOMENTO DEL ESTUDIO.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "findings": [
    {
      "id": "g_oligo",
      "category": "Líquido",
      "label": "Oligoamnios",
      "type": "checkbox",
      "replacesKey": "liquido",
      "textActive": "VOLUMEN DE LÍQUIDO AMNIÓTICO: DISMINUIDO (AFI FETO A {afi_a} CM), (AFI FETO B {afi_b} CM).",
      "conclusionText": "OLIGOAMNIOS."
    },
    {
      "id": "g_poli",
      "category": "Líquido",
      "label": "Polihidramnios",
      "type": "checkbox",
      "replacesKey": "liquido",
      "textActive": "VOLUMEN DE LÍQUIDO AMNIÓTICO: AUMENTADO (AFI FETO A {afi_a} CM), (AFI FETO B {afi_b} CM).",
      "conclusionText": "POLIHIDRAMNIOS."
    },
    {
      "id": "g_previa",
      "category": "Placenta",
      "label": "Placenta previa",
      "type": "checkbox",
      "replacesKey": "placenta",
      "textActive": "PLACENTA: INSERTA EN EL SEGMENTO INFERIOR CUBRIENDO EL ORIFICIO CERVICAL INTERNO.",
      "conclusionText": "PLACENTA PREVIA."
    },
    {
      "id": "g_desp",
      "category": "Placenta",
      "label": "Desprendimiento placentario",
      "type": "checkbox",
      "replacesKey": "placenta",
      "textActive": "PLACENTA: COLECCIÓN RETROPLACENTARIA QUE SEPARA LA PLACENTA DE LA PARED UTERINA.",
      "conclusionText": "SIGNOS DE DESPRENDIMIENTO PLACENTARIO. URGENTE."
    },
    {
      "id": "g_cervix",
      "category": "Cérvix",
      "label": "Cérvix corto",
      "type": "checkbox",
      "replacesKey": "cervix",
      "textActive": "CÉRVIX ACORTADO QUE MIDE {cervix} CM.",
      "conclusionText": "CÉRVIX CORTO. RIESGO DE PARTO PRETÉRMINO."
    },
    {
      "id": "g_cir_a",
      "category": "Biometría",
      "label": "Restricción de crecimiento feto A",
      "type": "checkbox",
      "replacesKey": "bio_a",
      "textActive": "BIOMETRÍA FETAL (FETO A):\nBPD {dbp_a} CM.\nHC {cc_a} CM.\nAC {ca_a} CM.\nFL {lf_a} CM.\nPESO APROXIMADO: {lb_a} LIBRAS {oz_a} OZ.\nBIOMETRÍA POR DEBAJO DEL PERCENTIL 10.",
      "conclusionText": "FETO A CON CRECIMIENTO POR DEBAJO DEL PERCENTIL 10."
    },
    {
      "id": "g_cir_b",
      "category": "Biometría",
      "label": "Restricción de crecimiento feto B",
      "type": "checkbox",
      "replacesKey": "bio_b",
      "textActive": "BIOMETRÍA FETAL (FETO B):\nBPD {dbp_b} CM.\nHC {cc_b} CM.\nAC {ca_b} CM.\nFL {lf_b} CM.\nPESO APROXIMADO: {lb_b} LIBRAS {oz_b} OZ.\nBIOMETRÍA POR DEBAJO DEL PERCENTIL 10.",
      "conclusionText": "FETO B CON CRECIMIENTO POR DEBAJO DEL PERCENTIL 10."
    },
    {
      "id": "g_obito_a",
      "category": "Cardíaca",
      "label": "Óbito feto A",
      "type": "checkbox",
      "replacesKey": "cardiaca",
      "textActive": "ACTIVIDAD CARDIACA: AUSENTE EN FETO A. (FHR FETO B {fcf_b} BPM).",
      "conclusionText": "ÓBITO DEL FETO A."
    },
    {
      "id": "g_obito_b",
      "category": "Cardíaca",
      "label": "Óbito feto B",
      "type": "checkbox",
      "replacesKey": "cardiaca",
      "textActive": "ACTIVIDAD CARDIACA: AUSENTE EN FETO B. (FHR FETO A {fcf_a} BPM).",
      "conclusionText": "ÓBITO DEL FETO B."
    },
    {
      "id": "g_cordon",
      "category": "Cordón",
      "label": "Circular de cordón",
      "type": "checkbox",
      "replacesKey": "cordon",
      "textActive": "CORDÓN UMBILICAL: CIRCULAR AL CUELLO FETAL EN UNO DE LOS PRODUCTOS.",
      "conclusionText": "CIRCULAR DE CORDÓN."
    }
  ]
});
