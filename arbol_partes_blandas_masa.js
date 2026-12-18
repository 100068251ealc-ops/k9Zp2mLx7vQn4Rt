/* Andy IA · árbol: Masa de partes blandas. Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "partes_blandas_masa",
 "titulo": "Masa de partes blandas",
 "icono": "🩹",
 "area": "Partes blandas",
 "claves": "partes blandas lipoma quiste epidermoide ganglion absceso hematoma hernia",
 "nodos": {
  "inicio": {
   "p": "¿Cómo es la lesión?",
   "ops": [
    {
     "t": "Ovalada, isoecoica a la grasa y compresible",
     "ir": "r_li"
    },
    {
     "t": "Quística con punto central o conexión a la piel",
     "ir": "r_ep"
    },
    {
     "t": "Quística junto a una articulación o tendón",
     "ir": "r_ga"
    },
    {
     "t": "Colección con edema y piel inflamada",
     "ir": "r_ab"
    },
    {
     "t": "Colección sin inflamación, tras un golpe",
     "ir": "r_he"
    },
    {
     "t": "Línea ecogénica con sombra y halo hipoecoico",
     "ir": "r_ce"
    },
    {
     "t": "Protrusión de grasa o intestino que aumenta con Valsalva",
     "ir": "r_hr"
    },
    {
     "t": "Sólida con flujo",
     "ir": "r_so"
    }
   ]
  },
  "r_li": {
   "dx": "Lipoma",
   "txt": "Nódulo ovalado isoecoico a la grasa, bien definido y compresible.",
   "crit": [
    "Isoecoico a la grasa",
    "Compresible"
   ],
   "dif": [
    "Lesión sólida con flujo: valora otras causas"
   ],
   "aplicar": {
    "est": "partes_blandas",
    "les": [
     "pb",
     "Lipoma"
    ]
   }
  },
  "r_ep": {
   "dx": "Quiste epidermoide",
   "txt": "Lesión ovalada hipoecoica en la dermis o hipodermis, con punto central y refuerzo posterior.",
   "crit": [
    "Punto central (poro)",
    "Refuerzo posterior"
   ],
   "aplicar": {
    "est": "partes_blandas",
    "les": [
     "pb",
     "Quiste epidermoide"
    ]
   }
  },
  "r_ga": {
   "dx": "Ganglión",
   "txt": "Imagen quística anecoica multilobulada próxima a una articulación o vaina tendinosa.",
   "crit": [
    "Anecoica y multilobulada",
    "Cerca de articulación o tendón"
   ],
   "aplicar": {
    "est": "partes_blandas",
    "les": [
     "pb",
     "Ganglión"
    ]
   }
  },
  "r_ab": {
   "dx": "Absceso",
   "txt": "Colección hipoecoica heterogénea con edema perilesional e hipervascularización periférica.",
   "crit": [
    "Colección heterogénea",
    "Edema y piel inflamada"
   ],
   "aplicar": {
    "est": "partes_blandas",
    "les": [
     "pb",
     "Absceso"
    ]
   }
  },
  "r_he": {
   "dx": "Hematoma",
   "txt": "Colección de ecogenicidad variable sin flujo interno.",
   "crit": [
    "Sin flujo",
    "Antecedente de trauma"
   ],
   "aplicar": {
    "est": "partes_blandas",
    "les": [
     "pb",
     "Hematoma"
    ]
   }
  },
  "r_ce": {
   "dx": "Cuerpo extraño",
   "txt": "Línea ecogénica con sombra acústica y halo hipoecoico.",
   "crit": [
    "Ecogénico con sombra",
    "Halo hipoecoico"
   ],
   "aplicar": {
    "est": "partes_blandas",
    "les": [
     "pb",
     "Cuerpo extraño"
    ]
   }
  },
  "r_hr": {
   "dx": "Hernia de pared",
   "txt": "Defecto de la pared con protrusión de grasa o intestino que aumenta con Valsalva.",
   "crit": [
    "Defecto de la pared",
    "Aumenta con Valsalva"
   ],
   "aplicar": {
    "est": "partes_blandas",
    "hall": "hernia_p"
   }
  },
  "r_so": {
   "dx": "Nódulo sólido",
   "txt": "Nódulo sólido con vascularización interna: valora correlación o biopsia.",
   "crit": [
    "Sólido",
    "Con flujo"
   ],
   "aplicar": {
    "est": "partes_blandas",
    "les": [
     "pb",
     "Nódulo sólido"
    ]
   }
  }
 }
});
