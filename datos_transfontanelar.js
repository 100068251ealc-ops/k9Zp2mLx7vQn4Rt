/* Estudio: Transfontanelar. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "transfontanelar",
  "title": "Transfontanelar",
  "icon": "fa-solid fa-notes-medical",
  "normalSections": {
    "header": "SONOGRAFIA TRANSFONTANELAR",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO A TRAVÉS DE LA FONTANELA ANTERIOR UTILIZANDO TRANSDUCTOR SECTORIAL, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, IDENTIFICÁNDOSE.",
    "ventriculos": "SISTEMA VENTRICULAR: Ventrículos laterales de tamaño y morfología normales (cuerno frontal {vent_mm} mm). Tercer y cuarto ventrículo normales.",
    "parenquima": "PARENQUIMA CEREBRAL: Ecogenicidad homogénea, surcos y cisuras conservados, sin lesiones focales ni hemorragias.",
    "linea": "ESTRUCTURAS DE LINEA MEDIA: Centradas, con cuerpo calloso y cavum del septum pellucidum visibles. Espacios subaracnoideos de tamaño normal.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nESTUDIO ULTRASONOGRAFICO TRANSFONTANELAR NORMAL.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "vent_mm",
      "label": "Ventrículo (mm)",
      "default": "5"
    },
    {
      "id": "les_mm",
      "label": "Lesión (mm)",
      "default": "6"
    }
  ],
  "findings": [
    {
      "id": "hidroc",
      "category": "Ventrículos",
      "label": "Ventriculomegalia / hidrocefalia",
      "type": "checkbox",
      "replacesKey": "ventriculos",
      "textActive": "SISTEMA VENTRICULAR: Dilatación de los ventrículos laterales (cuerno frontal {vent_mm} mm).",
      "conclusionText": "VENTRICULOMEGALIA ({vent_mm} MM). CORRELACIONAR CON PERIMETRO CEFALICO."
    },
    {
      "id": "hmg",
      "category": "Hemorragia",
      "label": "Hemorragia matriz germinal",
      "type": "select",
      "options": [
        "Sin hallazgo",
        "Grado I",
        "Grado II",
        "Grado III",
        "Grado IV"
      ],
      "replacesKey": "parenquima",
      "texts": {
        "Grado I": "PARENQUIMA CEREBRAL: Foco ecogénico subependimario en el surco caudotalámico, sin dilatación ventricular.",
        "Grado II": "PARENQUIMA CEREBRAL: Sangre intraventricular que ocupa menos del 50% del ventrículo, sin dilatación.",
        "Grado III": "PARENQUIMA CEREBRAL: Sangre intraventricular que ocupa más del 50% del ventrículo, con dilatación.",
        "Grado IV": "PARENQUIMA CEREBRAL: Hemorragia intraventricular con extensión parenquimatosa ecogénica."
      },
      "conclusionMap": {
        "Grado I": "HEMORRAGIA DE LA MATRIZ GERMINAL GRADO I.",
        "Grado II": "HEMORRAGIA INTRAVENTRICULAR GRADO II.",
        "Grado III": "HEMORRAGIA INTRAVENTRICULAR GRADO III.",
        "Grado IV": "HEMORRAGIA PARENQUIMATOSA GRADO IV."
      }
    },
    {
      "id": "leuco",
      "category": "Parénquima",
      "label": "Leucomalacia periventricular",
      "type": "checkbox",
      "replacesKey": "parenquima",
      "textActive": "PARENQUIMA CEREBRAL: Hiperecogenicidad periventricular persistente con lesiones quísticas.",
      "conclusionText": "LEUCOMALACIA PERIVENTRICULAR."
    },
    {
      "id": "quiste_plex",
      "category": "Parénquima",
      "label": "Quiste de plexos coroideos",
      "type": "checkbox",
      "replacesKey": "ventriculos",
      "textActive": "SISTEMA VENTRICULAR: Quiste de {les_mm} mm en plexo coroideo.",
      "conclusionText": "QUISTE DE PLEXOS COROIDEOS DE {les_mm} MM."
    },
    {
      "id": "quiste_sub",
      "category": "Parénquima",
      "label": "Quiste subependimario",
      "type": "checkbox",
      "replacesKey": "parenquima",
      "textActive": "PARENQUIMA CEREBRAL: Quiste subependimario de {les_mm} mm en el surco caudotalámico.",
      "conclusionText": "QUISTE SUBEPENDIMARIO DE {les_mm} MM."
    },
    {
      "id": "extra",
      "category": "Línea media",
      "label": "Colección extraaxial",
      "type": "checkbox",
      "replacesKey": "linea",
      "textActive": "ESTRUCTURAS DE LINEA MEDIA: Ensanchamiento del espacio subaracnoideo/colección extraaxial de {les_mm} mm.",
      "conclusionText": "COLECCION EXTRAAXIAL DE {les_mm} MM."
    },
    {
      "id": "calloso",
      "category": "Línea media",
      "label": "Agenesia / hipoplasia calloso",
      "type": "checkbox",
      "replacesKey": "linea",
      "textActive": "ESTRUCTURAS DE LINEA MEDIA: Cuerpo calloso no identificado, con ventrículos laterales paralelos.",
      "conclusionText": "SOSPECHA DE AGENESIA DEL CUERPO CALLOSO. SE SUGIERE RM."
    },
    {
      "id": "edema_cer",
      "category": "Parénquima",
      "label": "Edema cerebral",
      "type": "checkbox",
      "replacesKey": "parenquima",
      "textActive": "PARENQUIMA CEREBRAL: Ecogenicidad difusa aumentada con pérdida de la diferenciación y ventrículos colapsados.",
      "conclusionText": "SIGNOS DE EDEMA CEREBRAL DIFUSO."
    }
  ],
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "lesiones": [
    {
      "id": "tf",
      "label": "Quistes / focos",
      "seccion": "parenquima",
      "pref": "PARÉNQUIMA CEREBRAL",
      "sust": "LESIONES",
      "plural": "LESIONES CEREBRALES",
      "tipos": [
        "Quiste subependimario",
        "Quiste de plexos coroideos",
        "Foco hiperecogénico"
      ],
      "ubic": "Ubicación",
      "lados": [
        "Derecho",
        "Izquierdo"
      ],
      "lat": true,
      "base": "Ecogenicidad homogénea, surcos y cisuras conservados."
    }
  ]
});
