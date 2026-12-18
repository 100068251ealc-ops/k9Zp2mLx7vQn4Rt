/* Andy IA · árbol: Próstata: hallazgos y volumen. Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "prostata_hallazgos",
 "titulo": "Próstata: hallazgos y volumen",
 "icono": "🔹",
 "area": "Próstata",
 "claves": "prostata hiperplasia calcificacion quiste prostatitis volumen",
 "nodos": {
  "inicio": {
   "p": "¿Qué quieres aclarar?",
   "ops": [
    {
     "t": "Qué hallazgo veo en la próstata",
     "ir": "p1"
    },
    {
     "t": "Cómo clasificar el volumen",
     "ir": "pv"
    }
   ]
  },
  "p1": {
   "p": "¿Qué observas?",
   "ops": [
    {
     "t": "Aumentada, con el lóbulo medio protruyendo hacia la vejiga",
     "ir": "r_h"
    },
    {
     "t": "Focos hiperecogénicos alrededor de la uretra",
     "ir": "r_c"
    },
    {
     "t": "Imagen anecoica redondeada",
     "ir": "r_q"
    },
    {
     "t": "Aumentada, hipoecoica e hipervascular, con dolor",
     "ir": "r_p"
    },
    {
     "t": "Área hipoecoica focal en la zona periférica",
     "ir": "r_l"
    }
   ]
  },
  "pv": {
   "p": "¿Cuál es el volumen calculado?",
   "ops": [
    {
     "t": "Hasta 30 cc",
     "ir": "r_vn"
    },
    {
     "t": "Entre 30 y 50 cc",
     "ir": "r_vm"
    },
    {
     "t": "Más de 50 cc",
     "ir": "r_vg"
    }
   ]
  },
  "r_h": {
   "dx": "Hiperplasia prostática benigna",
   "txt": "Próstata aumentada de tamaño, de contornos regulares y ecoestructura heterogénea, con protrusión del lóbulo medio.",
   "crit": [
    "Aumento del volumen",
    "Protrusión intravesical"
   ],
   "aplicar": {
    "est": [
     "pelvica_masc",
     "prostata_transrectal"
    ],
    "hall": "hpb"
   }
  },
  "r_c": {
   "dx": "Calcificaciones prostáticas",
   "txt": "Focos ecogénicos en la zona periuretral con tamaño conservado.",
   "crit": [
    "Focos ecogénicos periuretrales"
   ],
   "aplicar": {
    "est": [
     "pelvica_masc",
     "prostata_transrectal"
    ],
    "hall": "calc_prost"
   }
  },
  "r_q": {
   "dx": "Quiste prostático",
   "txt": "Imagen anecoica de paredes finas.",
   "crit": [
    "Anecoica",
    "Pared fina"
   ],
   "aplicar": {
    "est": [
     "pelvica_masc",
     "prostata_transrectal"
    ],
    "hall": "quiste_prost"
   }
  },
  "r_p": {
   "dx": "Prostatitis (patrón)",
   "txt": "Próstata aumentada, hipoecoica e hipervascular. Correlacionar con la clínica.",
   "crit": [
    "Hipoecoica",
    "Hiperemia"
   ],
   "aplicar": {
    "est": [
     "pelvica_masc",
     "prostata_transrectal"
    ],
    "hall": "prostatitis"
   }
  },
  "r_l": {
   "dx": "Lesión hipoecoica focal",
   "txt": "Área hipoecoica focal en la zona periférica: valora PSA y resonancia.",
   "crit": [
    "Hipoecoica focal",
    "Zona periférica"
   ],
   "aplicar": {
    "est": [
     "pelvica_masc",
     "prostata_transrectal"
    ],
    "hall": "lesion_prost"
   }
  },
  "r_vn": {
   "dx": "Volumen normal",
   "txt": "Hasta unos 30 cc, dentro de lo esperado."
  },
  "r_vm": {
   "dx": "Aumento leve a moderado",
   "txt": "Entre 30 y 50 cc: crecimiento leve a moderado.",
   "aplicar": {
    "est": [
     "pelvica_masc",
     "prostata_transrectal"
    ],
    "hall": "hpb"
   }
  },
  "r_vg": {
   "dx": "Aumento marcado",
   "txt": "Más de 50 cc: crecimiento prostático marcado.",
   "aplicar": {
    "est": [
     "pelvica_masc",
     "prostata_transrectal"
    ],
    "hall": "hpb"
   }
  }
 }
});
