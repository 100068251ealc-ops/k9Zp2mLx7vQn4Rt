/* Estudio: Doppler Venoso MMII. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "doppler_venoso",
  "title": "Doppler Venoso MMII",
  "icon": "fa-solid fa-notes-medical",
  "normalSections": {
    "header": "SONOGRAFIA DOPPLER VENOSO DE MIEMBROS INFERIORES",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR LINEAL DE ALTA FRECUENCIA, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, DOPPLER COLOR Y ESPECTRAL, CON MANIOBRAS DE COMPRESIÓN Y VALSALVA, IDENTIFICÁNDOSE.",
    "profundo": "SISTEMA VENOSO PROFUNDO: Venas femoral común, femoral, poplítea y tibiales permeables, compresibles, con flujo fásico respiratorio y aumento con maniobras de compresión distal.",
    "superficial": "SISTEMA VENOSO SUPERFICIAL: Safenas magna y parva de calibre normal, compresibles, sin reflujo patológico.",
    "otros": "PARTES BLANDAS: Sin colecciones ni edema significativo.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nSISTEMA VENOSO PROFUNDO Y SUPERFICIAL PERMEABLE, SIN SIGNOS DE TROMBOSIS NI INSUFICIENCIA VALVULAR.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "seg",
      "label": "Segmento",
      "default": "femoral"
    },
    {
      "id": "lado",
      "label": "Lado",
      "default": "derecho"
    },
    {
      "id": "safena_mm",
      "label": "Safena (mm)",
      "default": "8"
    },
    {
      "id": "reflujo_s",
      "label": "Reflujo (seg)",
      "default": "2.5"
    },
    {
      "id": "baker_mm",
      "label": "Quiste de Baker (mm)",
      "default": "40"
    }
  ],
  "findings": [
    {
      "id": "tvp_ag",
      "category": "Sistema profundo",
      "label": "TVP aguda",
      "type": "checkbox",
      "replacesKey": "profundo",
      "textActive": "SISTEMA VENOSO PROFUNDO ({lado}): Vena {seg} distendida, no compresible, con material hipoecoico intraluminal y ausencia de flujo al Doppler color.",
      "conclusionText": "TROMBOSIS VENOSA PROFUNDA AGUDA EN VENA {seg} {lado}."
    },
    {
      "id": "tvp_cr",
      "category": "Sistema profundo",
      "label": "Trombosis crónica / postrombótica",
      "type": "checkbox",
      "replacesKey": "profundo",
      "textActive": "SISTEMA VENOSO PROFUNDO ({lado}): Vena {seg} con engrosamiento parietal, material ecogénico adherido y recanalización parcial.",
      "conclusionText": "SIGNOS DE TROMBOSIS CRONICA/POSTROMBOTICA EN VENA {seg} {lado}."
    },
    {
      "id": "tvp_ext",
      "category": "Sistema profundo",
      "label": "Trombo parcial no oclusivo",
      "type": "checkbox",
      "replacesKey": "profundo",
      "textActive": "SISTEMA VENOSO PROFUNDO ({lado}): Vena {seg} con defecto de llenado parcial al Doppler color y compresibilidad parcial.",
      "conclusionText": "TROMBO PARCIAL NO OCLUSIVO EN VENA {seg} {lado}."
    },
    {
      "id": "flebitis",
      "category": "Sistema superficial",
      "label": "Tromboflebitis superficial",
      "type": "checkbox",
      "replacesKey": "superficial",
      "textActive": "SISTEMA VENOSO SUPERFICIAL ({lado}): Safena con trombo intraluminal, no compresible, con edema del tejido circundante.",
      "conclusionText": "TROMBOFLEBITIS SUPERFICIAL {lado}."
    },
    {
      "id": "insuf_magna",
      "category": "Sistema superficial",
      "label": "Insuficiencia safena magna",
      "type": "checkbox",
      "replacesKey": "superficial",
      "textActive": "SISTEMA VENOSO SUPERFICIAL ({lado}): Safena magna dilatada ({safena_mm} mm) con reflujo patológico de {reflujo_s} s en maniobras de Valsalva/compresión.",
      "conclusionText": "INSUFICIENCIA VENOSA DE LA SAFENA MAGNA {lado}."
    },
    {
      "id": "insuf_parva",
      "category": "Sistema superficial",
      "label": "Insuficiencia safena parva",
      "type": "checkbox",
      "replacesKey": "superficial",
      "textActive": "SISTEMA VENOSO SUPERFICIAL ({lado}): Safena parva dilatada ({safena_mm} mm) con reflujo de {reflujo_s} s.",
      "conclusionText": "INSUFICIENCIA VENOSA DE LA SAFENA PARVA {lado}."
    },
    {
      "id": "safenofemoral",
      "category": "Sistema superficial",
      "label": "Incompetencia unión safenofemoral",
      "type": "checkbox",
      "replacesKey": "superficial",
      "textActive": "SISTEMA VENOSO SUPERFICIAL ({lado}): Unión safenofemoral con reflujo de {reflujo_s} s.",
      "conclusionText": "INCOMPETENCIA DE LA UNION SAFENOFEMORAL {lado}."
    },
    {
      "id": "varices",
      "category": "Sistema superficial",
      "label": "Várices tributarias",
      "type": "checkbox",
      "replacesKey": "superficial",
      "textActive": "SISTEMA VENOSO SUPERFICIAL ({lado}): Venas tributarias dilatadas y tortuosas, con flujo reflujo.",
      "conclusionText": "VARICES TRIBUTARIAS {lado}."
    },
    {
      "id": "baker",
      "category": "Otros",
      "label": "Quiste de Baker",
      "type": "checkbox",
      "replacesKey": "otros",
      "textActive": "PARTES BLANDAS: Colección anecoica en hueco poplíteo de {baker_mm} mm, comunicada con la articulación.",
      "conclusionText": "QUISTE DE BAKER {lado} DE {baker_mm} MM."
    },
    {
      "id": "edema_mi",
      "category": "Otros",
      "label": "Edema subcutáneo",
      "type": "checkbox",
      "replacesKey": "otros",
      "textActive": "PARTES BLANDAS: Engrosamiento del tejido subcutáneo con patrón en empedrado.",
      "conclusionText": "EDEMA SUBCUTANEO."
    }
  ],
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
});
