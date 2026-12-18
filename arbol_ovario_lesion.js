/* Andy IA · árbol: Lesión de ovario (tipo y O-RADS). Cada nodo: pregunta (p, ops) o resultado (dx). Editable. */
registrarAndy({
 "id": "ovario_lesion",
 "titulo": "Lesión de ovario (tipo y O-RADS)",
 "icono": "🫧",
 "area": "Ovarios",
 "claves": "ovario quiste hemorragico endometrioma dermoide orads complejo",
 "nodos": {
  "inicio": {
   "p": "¿De qué ovario hablamos?",
   "ops": [
    {
     "t": "Derecho",
     "ir": "o1",
     "set": {
      "lado": "d"
     }
    },
    {
     "t": "Izquierdo",
     "ir": "o1",
     "set": {
      "lado": "i"
     }
    }
   ]
  },
  "o1": {
   "p": "¿Cómo es la lesión?",
   "ops": [
    {
     "t": "Quística con líquido claro (anecoica)",
     "ir": "oq"
    },
    {
     "t": "Quística con ecos internos",
     "ir": "oe"
    },
    {
     "t": "Con tabiques (multilocular)",
     "ir": "om"
    },
    {
     "t": "Con componente sólido o sólida",
     "ir": "os"
    }
   ]
  },
  "oq": {
   "p": "¿Un solo compartimento, pared fina y sin flujo interno?",
   "ops": [
    {
     "t": "Sí",
     "ir": "r_s"
    },
    {
     "t": "No",
     "ir": "om"
    }
   ]
  },
  "oe": {
   "p": "¿Qué patrón tienen los ecos?",
   "ops": [
    {
     "t": "Red fina o coágulo retráctil, sin flujo",
     "ir": "r_h"
    },
    {
     "t": "Vidrio esmerilado homogéneo de bajo nivel",
     "ir": "r_e"
    },
    {
     "t": "Zona hiperecogénica con sombra, líneas o punta de iceberg",
     "ir": "r_d"
    },
    {
     "t": "Otro patrón",
     "ir": "om"
    }
   ]
  },
  "om": {
   "p": "¿Cómo son los tabiques?",
   "ops": [
    {
     "t": "Finos (menos de 3 mm), sin flujo ni nódulos",
     "ir": "r_m"
    },
    {
     "t": "Gruesos, con nódulos o flujo",
     "ir": "r_c"
    }
   ]
  },
  "os": {
   "p": "¿Cómo es el componente sólido?",
   "ops": [
    {
     "t": "Sólido liso, con sombra acústica y poco flujo",
     "ir": "r_f"
    },
    {
     "t": "Proyecciones papilares o contorno irregular con flujo",
     "ir": "r_c5"
    },
    {
     "t": "Otro",
     "ir": "r_c"
    }
   ]
  },
  "r_s": {
   "dx": "Quiste simple (O-RADS 1–2)",
   "txt": "Quiste unilocular anecoico de pared fina.",
   "crit": [
    "Anecoico, un solo compartimento",
    "Pared fina, refuerzo posterior"
   ],
   "dif": [
    "Folículo: hasta 3 cm en premenopáusica es O-RADS 1",
    "Menos de 10 cm: O-RADS 2"
   ],
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ov{lado}",
     "Quiste simple"
    ]
   }
  },
  "r_h": {
   "dx": "Quiste hemorrágico (O-RADS 2 si mide menos de 10 cm)",
   "txt": "Ecos en red de encaje o coágulo retráctil, sin flujo interno.",
   "crit": [
    "Red fina de ecos",
    "Coágulo que no tiene flujo"
   ],
   "dif": [
    "Los nódulos con flujo no son coágulos y cambian la categoría"
   ],
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ov{lado}",
     "Quiste hemorrágico"
    ]
   }
  },
  "r_e": {
   "dx": "Endometrioma (O-RADS 2; 3 si mide 10 cm o más)",
   "txt": "Quiste con ecos homogéneos de bajo nivel en vidrio esmerilado.",
   "crit": [
    "Vidrio esmerilado homogéneo",
    "Sin flujo interno"
   ],
   "dif": [
    "Valora focos ecogénicos en la pared"
   ],
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ov{lado}",
     "Endometrioma"
    ]
   }
  },
  "r_d": {
   "dx": "Quiste dermoide (O-RADS 2; 3 si mide 10 cm o más)",
   "txt": "Lesión con zona hiperecogénica, sombra acústica y líneas finas.",
   "crit": [
    "Punta de iceberg",
    "Líneas o puntos hiperecogénicos"
   ],
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ov{lado}",
     "Quiste dermoide"
    ]
   }
  },
  "r_m": {
   "dx": "Quiste multilocular liso (O-RADS 3; 4 si mide 10 cm o más)",
   "txt": "Quiste con tabiques finos, sin nódulos ni flujo.",
   "crit": [
    "Tabiques menores de 3 mm",
    "Sin componente sólido"
   ],
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ov{lado}",
     "Quiste complejo"
    ]
   }
  },
  "r_f": {
   "dx": "Lesión sólida lisa: fibroma o tecoma probable (O-RADS 3)",
   "txt": "Sólida, lisa, con sombra acústica y poco flujo.",
   "crit": [
    "Contorno liso",
    "Sombra acústica",
    "Poco flujo"
   ],
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ov{lado}",
     "Masa sólida"
    ]
   }
  },
  "r_c": {
   "dx": "Lesión compleja sospechosa (O-RADS 4)",
   "txt": "Quística con tabiques gruesos, nódulos o flujo.",
   "crit": [
    "Tabiques gruesos o nódulos",
    "Flujo en las partes sólidas"
   ],
   "dif": [
    "Valora ascitis o implantes peritoneales: eso sube a O-RADS 5"
   ],
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ov{lado}",
     "Quiste complejo"
    ]
   }
  },
  "r_c5": {
   "dx": "Lesión sólida irregular (O-RADS 4–5)",
   "txt": "Proyecciones papilares o contorno irregular con flujo.",
   "crit": [
    "Proyecciones papilares",
    "Contorno irregular con flujo"
   ],
   "dif": [
    "Con ascitis o implantes peritoneales: O-RADS 5"
   ],
   "aplicar": {
    "est": [
     "pelvica_fem",
     "transvaginal"
    ],
    "les": [
     "ov{lado}",
     "Masa sólida"
    ]
   }
  }
 }
});
