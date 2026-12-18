/* Estudio: Doppler Arterial MMII. Editable: agrega objetos en "findings" y variables en "measurements". Usa {variable} dentro de los textos. */
registrarEstudio({
  "id": "doppler_arterial",
  "title": "Doppler Arterial MMII",
  "icon": "fa-solid fa-notes-medical",
  "normalSections": {
    "header": "SONOGRAFIA DOPPLER ARTERIAL DE MIEMBROS INFERIORES",
    "tecnica": "TÉCNICA: SE REALIZA RASTREO ECOGRÁFICO UTILIZANDO TRANSDUCTOR LINEAL DE ALTA FRECUENCIA, OBTENIENDO IMÁGENES EN ESCALA DE GRISES, DOPPLER COLOR Y ESPECTRAL, IDENTIFICÁNDOSE.",
    "arterias": "SISTEMA ARTERIAL: Arterias femoral común, femoral superficial y profunda, poplítea y tibiales permeables, de paredes lisas, con flujo trifásico y velocidades pico sistólicas normales.",
    "otros": "PARTES BLANDAS: Sin colecciones ni masas.",
    "conclusionDefault": "IMPRESIÓN DIAGNÓSTICA:\nSISTEMA ARTERIAL PERMEABLE, SIN ESTENOSIS HEMODINAMICAMENTE SIGNIFICATIVAS.\nHACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS."
  },
  "measurements": [
    {
      "id": "seg",
      "label": "Segmento",
      "default": "femoral superficial"
    },
    {
      "id": "lado",
      "label": "Lado",
      "default": "derecho"
    },
    {
      "id": "est_pct",
      "label": "Estenosis (%)",
      "default": "70"
    },
    {
      "id": "vps",
      "label": "VPS (cm/s)",
      "default": "250"
    },
    {
      "id": "les_mm",
      "label": "Lesión (mm)",
      "default": "20"
    }
  ],
  "findings": [
    {
      "id": "estenosis",
      "category": "Arterias",
      "label": "Estenosis significativa",
      "type": "checkbox",
      "replacesKey": "arterias",
      "textActive": "SISTEMA ARTERIAL ({lado}): Arteria {seg} con estenosis del {est_pct}%, VPS de {vps} cm/s y flujo turbulento post-estenótico.",
      "conclusionText": "ESTENOSIS DEL {est_pct}% DE LA ARTERIA {seg} {lado}."
    },
    {
      "id": "oclusion",
      "category": "Arterias",
      "label": "Oclusión arterial",
      "type": "checkbox",
      "replacesKey": "arterias",
      "textActive": "SISTEMA ARTERIAL ({lado}): Arteria {seg} sin flujo al Doppler color/espectral, con flujo colateral de recanalización distal.",
      "conclusionText": "OCLUSION DE LA ARTERIA {seg} {lado}."
    },
    {
      "id": "placas",
      "category": "Arterias",
      "label": "Placas ateromatosas",
      "type": "checkbox",
      "replacesKey": "arterias",
      "textActive": "SISTEMA ARTERIAL ({lado}): Paredes con placas ateromatosas calcificadas, sin repercusión hemodinámica significativa.",
      "conclusionText": "ATEROMATOSIS ARTERIAL {lado} SIN ESTENOSIS SIGNIFICATIVAS."
    },
    {
      "id": "monofasico",
      "category": "Arterias",
      "label": "Flujo monofásico",
      "type": "checkbox",
      "replacesKey": "arterias",
      "textActive": "SISTEMA ARTERIAL ({lado}): Flujo monofásico amortiguado distal a {seg}, con VPS de {vps} cm/s.",
      "conclusionText": "FLUJO MONOFASICO DISTAL, SUGESTIVO DE ENFERMEDAD ARTERIAL PROXIMAL."
    },
    {
      "id": "aneur_pop",
      "category": "Arterias",
      "label": "Aneurisma poplíteo",
      "type": "checkbox",
      "replacesKey": "arterias",
      "textActive": "SISTEMA ARTERIAL ({lado}): Dilatación fusiforme de la arteria poplítea, con diámetro máximo de {les_mm} mm.",
      "conclusionText": "ANEURISMA POPLITEO {lado} DE {les_mm} MM."
    },
    {
      "id": "pseudoan",
      "category": "Otros",
      "label": "Pseudoaneurisma",
      "type": "checkbox",
      "replacesKey": "otros",
      "textActive": "PARTES BLANDAS: Imagen anecoica de {les_mm} mm con flujo turbulento en el interior (signo del yin-yang) comunicada con la arteria.",
      "conclusionText": "PSEUDOANEURISMA DE {les_mm} MM."
    },
    {
      "id": "fav",
      "category": "Otros",
      "label": "Fístula arteriovenosa",
      "type": "checkbox",
      "replacesKey": "otros",
      "textActive": "PARTES BLANDAS: Comunicación arteriovenosa con flujo arterializado en la vena y flujo de baja resistencia arterial.",
      "conclusionText": "FISTULA ARTERIOVENOSA."
    },
    {
      "id": "trombo_art",
      "category": "Arterias",
      "label": "Trombosis arterial aguda",
      "type": "checkbox",
      "replacesKey": "arterias",
      "textActive": "SISTEMA ARTERIAL ({lado}): Arteria {seg} ocupada por material hipoecoico, sin flujo.",
      "conclusionText": "TROMBOSIS ARTERIAL AGUDA DE LA ARTERIA {seg} {lado}. URGENTE."
    }
  ],
  "cierre": "HACER CORRELACIÓN CLÍNICA Y ESTUDIOS COMPLEMENTARIOS.",
  "lesiones": [
    {
      "id": "ar",
      "label": "Placas / estenosis",
      "seccion": "arterias",
      "pref": "SISTEMA ARTERIAL",
      "sust": "LESIONES",
      "plural": "LESIONES ARTERIALES",
      "tipos": [
        "Placa ateromatosa calcificada",
        "Estenosis significativa",
        "Oclusión"
      ],
      "ubic": "Segmento arterial",
      "lados": [
        "Derecho",
        "Izquierdo"
      ],
      "lat": true,
      "base": "Arterias femoral común, femoral superficial y profunda, poplítea y tibiales permeables, de paredes lisas, con flujo trifásico y velocidades pico sistólicas normales."
    }
  ]
});
